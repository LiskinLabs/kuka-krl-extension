import { SCENARIOS_FREE } from './scenarios_free'
import { SCENARIOS_PRO_A } from './scenarios_pro_a'
import { SCENARIOS_PRO_B } from './scenarios_pro_b'
import type { ScenarioDoc, DomainId, LocaleKey } from './scenarios_types'

export type { ScenarioDoc, DomainId, LocaleKey }

export const ALL_SCENARIOS: ScenarioDoc[] = [
  ...SCENARIOS_FREE,
  ...SCENARIOS_PRO_A,
  ...SCENARIOS_PRO_B,
]

export const SCENARIO_BY_KEY: Record<string, ScenarioDoc> = Object.fromEntries(
  ALL_SCENARIOS.map((s) => [s.key, s]),
)
