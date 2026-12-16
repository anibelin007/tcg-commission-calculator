import { useTranslation } from 'react-i18next'
import type { Market, TargetLevel } from '../../domain/commission'
import { motivationKey, surplusOverLevel, type Plan, type TargetCheck } from '../../domain/planning'
import { formatAmount, formatPoints } from '../../shared/format'

interface PlanResultCardProps {
  /** `forecast`: the month's forecast; `today`: what has been made so far (PF-02, PO 2026-12-16). */
  variant: 'forecast' | 'today'
  title: string
  check: TargetCheck
  plan: Plan
  market: Market
  target: TargetLevel
}

/**
 * Result of a plan against the target: requirement by requirement, the level reached, the own CT
 * still needed and the estimated commission. Used for the forecast and for the points so far.
 */
export function PlanResultCard({ variant, title, check, plan, market, target }: PlanResultCardProps) {
  const { t, i18n } = useTranslation('calculator')
  const locale = i18n.language
  const points = (value: number) => formatPoints(locale, value)
  const money = (value: number) => formatAmount(locale, value, market.currency)
  const measure = (key: string) => t(`simulation.measures.${key}`)
  const { result } = check
  const key = (name: string) => (variant === 'today' ? `plan.today.${name}` : `plan.${name}`)

  return (
    <section aria-label={title} className={`flex flex-col gap-4 rounded bg-white p-4 sm:p-6 ${variant === 'today' ? 'border-2 border-tcg-primary' : 'border border-tcg-surface-strong'}`}>
      <h2 className="text-2xl">{title}</h2>
      <ul className="flex flex-col gap-2 text-sm">
        {check.paths.map((path, index) => (
          <li key={index} className="rounded bg-tcg-page px-3 py-2">
            {check.paths.length > 1 && <p className="font-semibold">{t('simulation.next.option', { number: index + 1 })}</p>}
            {path.requirements.map((r) => (
              <p key={r.measure}>
                {r.missing > 0
                  ? t('plan.requirementMissing', { measure: measure(r.measure), actual: points(r.actual), min: points(r.min), missing: points(r.missing) })
                  : t('plan.requirementMet', { measure: measure(r.measure), actual: points(r.actual), min: points(r.min) })}
              </p>
            ))}
          </li>
        ))}
      </ul>
      <p className="text-sm">
        {t(key('volumes'), { tt: points(result.volumes.tt), tt1: points(result.volumes.tt1), tt2: points(result.volumes.tt2), tt3: points(result.volumes.tt3) })}
      </p>
      <div className="flex flex-col gap-3 rounded bg-tcg-surface px-4 py-4">
        {check.met ? (
          <p className="text-lg font-semibold text-tcg-primary">{t(key('targetMet'), { level: target })}</p>
        ) : (
          <p className="font-semibold text-tcg-heading">
            {t(key('ownNeeded'), { own: points(check.ownNeeded), extra: points(Math.max(0, check.ownNeeded - plan.ownCt)), level: target })}
          </p>
        )}
        <p className="font-semibold text-tcg-heading">
          {result.level === null ? t(key('reachedNone')) : `${t(key('reached'), { level: result.level })} · ${t(`plan.motivation.${motivationKey(result.level)}`)}`}
        </p>
        {result.level !== null && (
          <p className="text-sm">{t('plan.surplus', { percent: new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 0 }).format(surplusOverLevel(plan, market, result.level as TargetLevel)) })}</p>
        )}
        <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
          <span className="font-semibold text-tcg-heading">{t(key('commission'))}</span>
          <span className="text-3xl font-semibold text-tcg-primary tabular-nums sm:text-4xl">{money(result.amount)}</span>
        </div>
        {!check.met && <p className="text-sm font-semibold">{t('plan.commissionWithOwn', { own: points(check.ownNeeded), amount: money(check.resultWithOwnNeeded.amount) })}</p>}
      </div>
    </section>
  )
}
