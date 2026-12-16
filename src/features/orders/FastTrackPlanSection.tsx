import { useId } from 'react'
import { useTranslation } from 'react-i18next'
import type { Market } from '../../domain/commission'
import { FAST_TRACK_PLAN_TARGETS, FAST_TRACK_TABLE_EUR, PARTNER_LEVELS, fastTrackRequirement, partnerPoints, type FastTrackPlan } from '../../domain/orders'
import { formatAmount, formatPoints } from '../../shared/format'
import { NumberField } from '../../components/NumberField'
import { parsePlanPoints } from '../../state/orders-data'
import { selectClass } from './ProductSelect'

interface FastTrackPlanSectionProps {
  market: Market
  /** 0 = no plan. */
  target: number
  partners: readonly string[]
  plan: FastTrackPlan | null
  /** Short labels: registration month first, then the 8 Fast Track months. */
  registrationLabel: string
  monthLabels: readonly string[]
  onTargetChange: (target: number) => void
  onPartnersChange: (partners: string[]) => void
}

const CUSTOM = 'custom'
const cell = 'border border-tcg-surface-strong px-2 py-1'

/**
 * Fast Track plan of tab 4 (PF-10, D-030): one new partner a month from the registration month up
 * to a chosen Fast Track month, with the points the new partner would need each month.
 */
export function FastTrackPlanSection(props: FastTrackPlanSectionProps) {
  const { market, target, partners, plan } = props
  const { t, i18n } = useTranslation('calculator')
  const locale = i18n.language
  const toggleId = useId()
  const targetId = useId()
  const money = (value: number) => formatAmount(locale, value, 'EUR')
  const points = (value: number) => formatPoints(locale, value)
  const presets = PARTNER_LEVELS.map((level) => ({ level, value: String(partnerPoints(market, level)) }))
  const setPartner = (index: number, value: string) => {
    const next = Array.from({ length: Math.max(partners.length, index + 1) }, (_, i) => partners[i] ?? presets[0]!.value)
    next[index] = value
    props.onPartnersChange(next)
  }
  const amountFor = (month: number) => {
    const requirement = fastTrackRequirement(month)
    return FAST_TRACK_TABLE_EUR.find((row) => row.level === requirement.level && row.partners === requirement.partners)?.amount ?? 0
  }

  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-xl font-semibold text-tcg-heading">{t('orders.plan.title')}</h2>
      <p className="text-sm">{t('orders.plan.intro')}</p>
      <label htmlFor={toggleId} className="flex items-center gap-2 font-semibold text-tcg-heading">
        <input id={toggleId} type="checkbox" checked={target > 0} onChange={(event) => props.onTargetChange(event.target.checked ? 4 : 0)} className="size-5 accent-tcg-primary" />
        {t('orders.plan.toggle')}
      </label>

      {target > 0 && plan && (
        <>
          <div className="flex flex-col gap-1">
            <label htmlFor={targetId} className="text-sm font-semibold text-tcg-heading">
              {t('orders.plan.target')}
            </label>
            <select id={targetId} value={target} onChange={(event) => props.onTargetChange(Number(event.target.value))} className={selectClass}>
              {FAST_TRACK_PLAN_TARGETS.map((month) => (
                <option key={month} value={month}>
                  {t('orders.plan.targetOption', { month, label: props.monthLabels[month - 1] ?? '', level: fastTrackRequirement(month).level, count: fastTrackRequirement(month).partners, amount: money(amountFor(month)) })}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-sm">{t('orders.plan.partnersHelp')}</p>
            {Array.from({ length: target }, (_, index) => {
              const raw = partners[index] ?? presets[0]!.value
              const isPreset = presets.some((preset) => preset.value === raw)
              const invalid = parsePlanPoints(raw) === null
              const name = t('orders.partners.name', { number: index + 1 })
              const joins = index === 0 ? props.registrationLabel : (props.monthLabels[index - 1] ?? '')
              return (
                <div key={index} className="flex flex-wrap items-center gap-3 rounded border border-tcg-surface-strong bg-white p-3">
                  <span className="min-w-36 font-semibold text-tcg-heading">{t('orders.plan.joins', { name, month: joins })}</span>
                  <select
                    aria-label={t('orders.plan.partnerPoints', { name })}
                    value={isPreset ? raw : CUSTOM}
                    onChange={(event) => setPartner(index, event.target.value === CUSTOM ? '' : event.target.value)}
                    className={selectClass}
                  >
                    {presets.map((preset) => (
                      <option key={preset.level} value={preset.value}>
                        {t('orders.partners.levelOption', { level: preset.level, points: points(Number(preset.value)) })}
                      </option>
                    ))}
                    <option value={CUSTOM}>{t('orders.plan.custom')}</option>
                  </select>
                  {!isPreset && (
                    <div className="w-36">
                      <NumberField label={t('orders.plan.customPoints', { name })} value={raw} onChange={(value) => setPartner(index, value)} error={invalid ? t('orders.invalidQuantity') : undefined} />
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm tabular-nums">
              <thead className="bg-tcg-surface-strong text-left text-tcg-heading">
                <tr>
                  <th scope="col" className={cell}>{t('orders.plan.month')}</th>
                  <th scope="col" className={cell}>{t('orders.plan.joining')}</th>
                  <th scope="col" className={cell}>{t('orders.plan.active')}</th>
                  <th scope="col" className={cell}>{t('orders.plan.minimum')}</th>
                  <th scope="col" className={cell}>{t('orders.plan.needed')}</th>
                  <th scope="col" className={cell}>{t('orders.plan.commission')}</th>
                  <th scope="col" className={cell}>{t('orders.plan.bonus')}</th>
                </tr>
              </thead>
              <tbody>
                {plan.rows.map((row) => (
                  <tr key={row.month} className={row.month === plan.target ? 'bg-tcg-accent/40 font-semibold' : undefined}>
                    <th scope="row" className={`${cell} whitespace-nowrap text-left`}>{t('orders.plan.monthLabel', { month: row.month, label: props.monthLabels[row.month - 1] ?? '' })}</th>
                    <td className={cell}>{row.joining ? t('orders.partners.name', { number: row.joining }) : '—'}</td>
                    <td className={`${cell} text-center`}>{row.activePartners}</td>
                    <td className={cell}>{t('orders.plan.minimumValue', { level: row.requirement.level, count: row.requirement.partners })}</td>
                    <td className={`${cell} text-right`}>{t('orders.sheet.points', { points: points(row.requiredCt) })}</td>
                    <td className={`${cell} text-right`}>{money(row.commission.amount)}</td>
                    <td className={`${cell} text-right`}>{money(row.fastTrack.bonus)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="font-semibold text-tcg-heading">{t('orders.plan.summary', { month: plan.target, amount: money(plan.rows.at(-1)?.fastTrack.bonus ?? 0), total: money(plan.totalBonus) })}</p>
          <p className="text-sm">{t('orders.plan.note')}</p>
        </>
      )}
    </section>
  )
}
