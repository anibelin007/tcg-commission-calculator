import type { FastTrackPlanRow } from '../../domain/orders'
import type { Translate } from './scenario'

/**
 * «What to do» in one month of the Fast Track plan (PF-10, D-030), in neutral infinitive (PO,
 * 2026-12-16): month 1 reports the example orders (and what is missing); later months give the
 * points to reach, with an estimate in euros; every month but the last names the partner to bring in.
 */
export function planStep(t: Translate, row: FastTrackPlanRow, format: { points: (value: number) => string; money: (value: number) => string }, euroPerPoint: number): string {
  const parts =
    row.month === 1
      ? [
          t('orders.sheet.planStepFirst', { points: format.points(row.ct) }),
          ...(row.missing > 0 ? [t('orders.sheet.planStepMissing', { points: format.points(row.missing), level: row.targetLevel })] : []),
        ]
      : [t('orders.sheet.planStepPoints', { points: format.points(row.requiredCt), amount: format.money(Math.round(row.requiredCt * euroPerPoint)) })]
  if (row.joining) parts.push(t('orders.sheet.planStepPartner', { number: row.joining }))
  return parts.join(' · ')
}
