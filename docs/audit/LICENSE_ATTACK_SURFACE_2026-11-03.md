# License Attack Surface — 1.9.9

Дата: 2026-11-03. Воспроизводимый аудит:
`extension/tests/audit_license_attack_surface.js`.
Машинный отчёт: `docs/audit/license_attack_surface_2026-11-03.json`.
Ключи и HWID в отчёт не попадают; сеть заменена offline-заглушкой.

## 1. Результаты

| Вектор | Статус | Механизм |
|---|---|---|
| Чистый профиль → trial 14 дней | PASS | trial активирован, Pro разблокирован |
| Очистка `globalState` + `SecretStorage` → второй trial | **BLOCKED** | machine-wide маркер `~/.liskinlabs/trial-state.json` |
| Подделка cache с HMAC по HWID | **BLOCKED** | v3-подпись `HMAC(HWID + pepper)` |
| Подделка v3 с угаданным pepper | **BLOCKED** | подпись не совпадает |
| Изменение полей cache без переподписи | BLOCKED | HMAC не совпадает |
| Откат часов > 120 c | BLOCKED | monotonic lock + lockdown |
| Поддельный air-gap сертификат | BLOCKED | Ed25519 verify fails |
| Master-key hash в production bundle | BLOCKED | `de17ba…` отсутствует в `client/out/main.js` |

## 2. Cache v3: как устроено

`saveLicenseCache()` теперь пишет две подписи:

```json
{
  "data": { "...": "..." },
  "signature": "HMAC(HWID, data)",
  "signatureV3": "HMAC(HWID + pepper, data)"
}
```

- `signatureV3` — предпочтительная подпись для 1.9.9+.
- `signature` остаётся для downgrade-совместимости: 1.9.8 и старше
  продолжают читать кэш.
- Новые кэши без `signatureV3` отклоняются.
- Старые `v2/v1/legacy` кэши принимаются только в миграционном окне:
  `lastValidated < 2026-11-03T00:00:00Z`, либо это активный trial,
  либо это air-gap кэш с валидным Ed25519-сертификатом.
- При первой загрузке старый кэш автоматически переподписывается в v3.

Это не заменяет серверный Ed25519: pepper находится в обфусцированном
бандле. Но тривиальный обход «HWID и есть ключ HMAC» закрыт.

## 3. Trial: machine-wide маркер

`activateTrialCommand()` теперь проверяет три места:

1. `SecretStorage["krl_trial_used_token"]`;
2. `globalState["krl_trial_used_token"]`;
3. `~/.liskinlabs/trial-state.json` — HMAC(HWID), переживает сброс профиля.

Файл содержит только `trialHash`, `hardwareId` и `recordedAt`; PII нет.
Для тестов и air-gapped стендов путь можно переопределить
`KRL_TRIAL_STATE_DIR`.

Ограничение: пользователь с локальным доступом может удалить файл.
Это осознанный компромисс: trial — маркетинговый инструмент, а не
криптографический trust boundary.

## 4. Миграционные тесты

`tests/test_v199_license_hardening.js`:

- v3 cache принят;
- новый v2 cache без v3 отклонён;
- pre-1.9.9 v2 cache принят и мигрирован в v3;
- подмена поля в v3 отклонена;
- сброс профиля не выдаёт второй trial;
- удаление machine-wide маркера снова разрешает trial (граница модели).

`tests/audit_license_attack_surface.js` подтверждает все векторы из §1.

## 5. Live deactivation

Проверено на реальном ключе в dev-host:

1. live activation → Pro unlocked;
2. `krl.deactivateLicense` → локальный кэш очищен, Pro locked;
3. повторная активация → Pro unlocked.

Ключ и instance ID в отчёт не сохраняются. Операция выполнена с разрешения
владельца; рабочая станция оставлена в активированном состоянии.

## 6. Остаточные риски

1. Pepper извлекаем из обфусцированного бандла; для сильной модели нужен
   только серверный Ed25519 entitlement.
2. Machine-wide trial marker удаляется локально.
3. `KRL_STRICT_ENTITLEMENT=1` не включать без отдельного прогона старого
   кэша на чистом профиле.
