# Security Incident — committed local vault and license key

Дата: 2026-11-03. Статус: **локализовано в текущем дереве, история и ключи
требуют действий владельца**.

## 1. Что обнаружено

1. `private/SECRETS_AND_CREDENTIALS.md`, `private/cloudflare-worker.dev.vars`
   и `private/telemetry-admin.env.local` были **отслеживаемыми файлами Git**
   и присутствовали в `origin/main`.
2. В `private/SECRETS_AND_CREDENTIALS.md` находились, среди прочего:
   - приватный Ed25519-ключ для air-gap лицензий;
   - Dodo API key и webhook secret;
   - GitHub/GitLab PAT;
   - RSA-ключ телеметрии;
   - ключи внешних AI/API-сервисов;
   - пароль БД и учётные данные контроллера.
3. В `extension/tests/test_v199_e2e_activation_deactivation.js` был
   захардкожен production license key.
4. Публичный репозиторий `kuka-krl-extension-public` проверен: совпадений
   по ключевым шаблонам — 0.
5. В локальном `.git/config` публичного репозитория GitLab remote URL
   содержал PAT в открытом виде. Remote private-репозитория чист.
6. Приватный Ed25519-ключ из vault **не соответствует** текущему
   `LISKIN_LABS_AIRGAP_PUBLIC_KEY` (derived public key ≠ embedded public
   key). Поэтому текущий production AirGap-ключ не подтверждён как
   скомпрометированный, но сам vault считается раскрытым.

Фактические значения в этот отчёт и в чат не переносятся.

## 2. Что уже сделано

- `private/` добавлен в `.gitignore` и снят с отслеживания
  (`git rm -r --cached private`); файлы остались на диске.
- Удаление `private/` и очистка теста запушены в GitHub и GitLab
  (`3bc761c..c59ba8a`); текущий HEAD не содержит vault.
- Локальный backup vault: `C:\Projects\01_Robotics\kuka-krl-extension-private-vault-backup-2026-11-03`
  (21 файл, вне Git).
- Production license key удалён из теста; используется
  `KRL_E2E_LICENSE_KEY` / `KRL_E2E_SINGLE_SEAT_KEY`.
- Добавлен `tests/test_secret_hygiene.js`: сканирует 957 tracked-файлов,
  запрещает private-key blocks, PAT, Dodo secrets и production key.
- Текущее дерево: secret hygiene — 0 leaks.
- VSIX не содержит `private/`; проверка `vsce ls` — 59 файлов, без vault.

## 3. Что обязательно сделать владельцу

1. **Ротировать все секреты из vault**, в первую очередь:
   - Ed25519 AirGap signing key;
   - Dodo API key и webhook secret;
   - GitHub/GitLab PAT;
   - RSA telemetry key;
   - AI/API keys, DB password, controller credentials.
2. **Air-gap лицензии:** старый публичный ключ скомпрометирован. Нужен
   новый keypair, новая публикация public key в расширении и процедура
   перевыпуска/отзыва старых сертификатов. Это license-scope изменение,
   поэтому не выполнено автономно.
3. **История Git:** секреты остаются в старых коммитах `origin/main`
   (минимум `d567b04`, `eed1dcb`). Нужен согласованный history rewrite
   (`git filter-repo`) + force push + запрос в GitHub/GitLab Support на
   purge кэша. Это destructive-операция; перед ней нужен bundle backup
   и подтверждение, что все клоны будут пересозданы.
4. **Проверить доступы:** кто имел доступ к private-репозиторию, логи
   CI, fork-и, GitHub Actions artifacts.
5. **Считать production license key `TEKNOROB-<redacted>` раскрытым** и перевыпустить
   его в Dodo; старые активации при необходимости деактивировать.
6. **Удалить PAT из `.git/config` публичного репозитория** и ротировать
   его; проверить, не попал ли он в shell history/логи.

## 4. Почему history rewrite не выполнен в этой сессии

- 431 коммит, несколько веток и расходящийся GitLab `main`.
- Force push в protected branch требует temporary unprotect; без этого
  remote отклонит push.
- Rewrite не отзывает уже скопированные ключи; без ротации он даёт
  ложное чувство безопасности.

Это единственный блокер, который нельзя закрыть только кодом расширения.
