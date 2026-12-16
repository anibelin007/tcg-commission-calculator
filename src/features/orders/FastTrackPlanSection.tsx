import { useId } from 'react'
import { useTranslation } from 'react-i18next'
import type { Market } from '../../domain/commission'
import { FAST_TRACK_PLAN_LENGTHS, PARTNER_LEVELS, PLAN_LEVEL, partnerPoints, type FastTrackPlan, type PartnerLevel } from '../../domain/orders'
import { formatAmount, formatPoints } from '../../shared/format'
import { planStep } from './plan-text'
import { selectClass } from './ProductSelect'

interface FastTrackPlanSectionProps {
  market: Market
  /** 0 = no plan. */
  months: number
  partnerLevel: PartnerLevel
  plan: FastTrackPlan | null
  euroPerPoint: number
  registrationLabel: string
  /** Short labels of the Fast Track months. */
  monthLabels: readonly string[]
  onMonthsChange: (months: number) => void
  onPartnerLevelChange: (level: PartnerLevel) => void
}

/**
 * Fast Track plan of tab 4 (PF-10, D-030): «what to do month by month» for 2–4 months, one new
 * partner a month from the registration month, level 3 and level 4 in the last month.
 */
export function FastTrackPlanSection(props: FastTrackPlanSectionProps) {
  const { market, months, plan } = props
  const { t, i18n } = useTranslation('calculator')
  const locale = i18n.language
  const toggleId = useId()
  const lengthId = useId()
  const levelId = useId()
  const money = (value: number) => formatAmount(locale, value, 'EUR')
  const points = (value: number) => formatPoints(locale, value)
  const last = plan?.rows.at(-1)

  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-xl font-semibold text-tcg-heading">{t('orders.plan.title')}</h2>
      <p className="text-sm">{t('orders.plan.intro')}</p>
      <label htmlFor={toggleId} className="flex items-center gap-2 font-semibold text-tcg-heading">
        <input id={toggleId} type="checkbox" checked={months > 0} onChange={(event) => props.onMonthsChange(event.target.checked ? 4 : 0)} className="size-5 accent-tcg-primary" />
        {t('orders.plan.toggle')}
      </label>

      {plan && last && (
        <>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="flex flex-col gap-1">
              <label htmlFor={lengthId} className="text-sm font-semibold text-tcg-heading">
                {t('orders.plan.length')}
              </label>
              <select id={lengthId} value={months} onChange={(event) => props.onMonthsChange(Number(event.target.value))} className={selectClass}>
                {FAST_TRACK_PLAN_LENGTHS.map((length) => (
                  <option key={length} value={length}>
                    {t('orders.plan.lengthOption', { count: length })}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor={levelId} className="text-sm font-semibold text-tcg-heading">
                {t('orders.plan.partnerLevel')}
              </label>
              <select id={levelId} value={props.partnerLevel} onChange={(event) => props.onPartnerLevelChange(Number(event.target.value) as PartnerLevel)} className={selectClass}>
                {PARTNER_LEVELS.map((level) => (
                  <option key={level} value={level}>
                    {t('orders.partners.levelOption', { level, points: points(partnerPoints(market, level)) })}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <p className="text-sm">{t('orders.sheet.planStart', { month: props.registrationLabel, points: points(partnerPoints(market, props.partnerLevel)) })}</p>

          <ol className="flex flex-col gap-2">
            {plan.rows.map((row) => (
              <li key={row.month} className={`flex flex-col gap-1 rounded border p-3 ${row.month === plan.months ? 'border-tcg-accent bg-tcg-accent/30' : 'border-tcg-surface-strong bg-white'}`}>
                <span className="font-semibold text-tcg-heading">
                  {t('orders.sheet.ftMonth')} {row.month} · {props.monthLabels[row.month - 1]} · {t('orders.sheet.planLevelValue', { level: row.targetLevel })}
                </span>
                <span>{planStep((key, options) => t(key, options), row, { points, money }, props.euroPerPoint)}</span>
                <span className="text-sm">
                  {t('orders.sheet.planActive')}: {row.activePartners} · {t('orders.sheet.planCommission')}: {money(row.commission.amount)} · {t('orders.sheet.planBonus')}: {money(row.fastTrack.bonus)} · {t('orders.sheet.planRowTotal')}: <strong>{money(row.commission.amount + row.fastTrack.bonus)}</strong>
                </span>
              </li>
            ))}
          </ol>

          <div className="flex flex-col gap-1 rounded border-2 border-tcg-accent px-4 py-3">
            <p className="font-semibold text-tcg-heading">
              {t('orders.sheet.planResult', { count: plan.months, label: props.monthLabels[plan.months - 1] ?? '', commission: money(last.commission.amount), bonus: money(last.fastTrack.bonus), amount: money(last.commission.amount + last.fastTrack.bonus) })}
            </p>
            <p>{t('orders.sheet.planTotal', { count: plan.months, amount: money(plan.total) })}</p>
          </div>
          <p className="rounded bg-tcg-surface-strong px-4 py-3 font-semibold text-tcg-heading">{t('orders.sheet.planDuplicate', { points: points(partnerPoints(market, PLAN_LEVEL)) })}</p>
          <p className="text-sm">{t('orders.plan.note')}</p>
        </>
      )}
    </section>
  )
}
