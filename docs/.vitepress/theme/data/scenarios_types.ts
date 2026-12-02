export type LocaleKey = 'en' | 'ru' | 'de' | 'es' | 'it' | 'tr'

export type DomainId =
  | 'quick-actions'
  | 'motion-splines'
  | 'safety-hygiene'
  | 'kinematics-cam'
  | 'protocols-sim'
  | 'live-vrc'
  | 'backups-git'
  | 'licensing-ai-support'

export interface ScenarioLocaleContent {
  title: string
  summary: string
  howItWorks: string
  useCases: string[]
  beforeText: string
  afterText: string
}

export interface ScenarioDoc {
  key: string
  domain: DomainId
  tier: 'free' | 'pro'
  codeBefore?: string
  codeAfter?: string
  i18n: Record<LocaleKey, ScenarioLocaleContent>
}
