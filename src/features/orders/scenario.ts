/** The `t` of react-i18next, narrowed to what this module needs. */
export type Translate = (key: string, options: Record<string, string | number>) => string

export interface ScenarioInput {
  /** Translated starter set name. */
  starter: string
  founderSetName: string | null
  /** Formatted customer revenue, or null without customer orders. */
  sales: string | null
  activePartners: number
}

/**
 * What a simulation assumes, in short parts: registration option (+ Founder Bonus Set), customer
 * sales, active direct partners. Shown on the sheet and used in the PDF file name, so different
 * simulations for the same person can be told apart (PO, 2026-12-14; D-029).
 */
export function scenarioParts(t: Translate, input: ScenarioInput): string[] {
  return [
    input.founderSetName ? t('orders.sheet.scenarioStartFounder', { starter: input.starter, founder: input.founderSetName }) : t('orders.sheet.scenarioStart', { starter: input.starter }),
    input.sales ? t('orders.sheet.scenarioSales', { amount: input.sales }) : t('orders.sheet.scenarioNoSales', {}),
    partnersPart(t, input.activePartners),
  ]
}

export function partnersPart(t: Translate, activePartners: number): string {
  return activePartners === 0 ? t('orders.sheet.scenarioNoPartners', {}) : t('orders.sheet.scenarioPartners', { count: activePartners })
}
