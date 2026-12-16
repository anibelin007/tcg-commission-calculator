import { useTranslation } from 'react-i18next'
import type { Market } from '../../domain/commission'
import type { FastTrackMonth, FounderSet, OrderSimulation } from '../../domain/orders'
import { formatAmount, formatPoints } from '../../shared/format'
import { TeamDiagram } from './TeamDiagram'

interface OrdersResultProps {
  simulation: OrderSimulation
  market: Market
  /** Fast Track of the first statement month (Business Booster only). */
  fastTrack: FastTrackMonth | null
  /** First-statement dates, prospect mode only. */
  dates: { statement: string; payDate: string } | null
  founderSet: FounderSet | null
  /** Same simulation without the Founder Bonus Set, with its Fast Track. */
  withoutFounder: { simulation: OrderSimulation; fastTrack: FastTrackMonth | null } | null
}

/** Result of a simulation with orders: revenue, points, level, estimated commission, Fast Track. */
export function OrdersResult({ simulation, market, fastTrack, dates, founderSet, withoutFounder }: OrdersResultProps) {
  const { t, i18n } = useTranslation('calculator')
  const locale = i18n.language
  const points = (value: number) => formatPoints(locale, value)
  const money = (value: number) => formatAmount(locale, value, market.currency)
  const { result } = simulation
  const total = result.amount + (fastTrack?.bonus ?? 0)
  const levelText = (level: number | null) => (level === null ? t('orders.result.noLevel') : t('orders.result.level', { level }))

  return (
    <section aria-label={t('orders.result.title')} className="flex flex-col gap-4 rounded border border-tcg-surface-strong bg-white p-4 sm:p-6">
      <h2 className="text-2xl">{t('orders.result.title')}</h2>
      <ul className="flex flex-col gap-1 text-sm">
        <li>{t('orders.result.revenue', { amount: money(simulation.customerRevenue), points: points(simulation.customerPoints) })}</li>
        {founderSet && <li>{t('orders.result.founder', { name: founderSet.name, points: points(simulation.founderPoints) })}</li>}
        {simulation.partnerPoints.length > 0 && (
          <li>{t('orders.result.partners', { count: simulation.partnerPoints.length, points: points(simulation.partnerPoints.reduce((a, b) => a + b, 0)) })}</li>
        )}
      </ul>
      {simulation.partnerPoints.length > 0 && (
        <TeamDiagram
          compact
          centre={t('orders.result.you')}
          centrePoints={t('orders.sheet.points', { points: points(simulation.ct) })}
          partners={simulation.partnerPoints.map((value, index) => ({ label: t('orders.partners.name', { number: index + 1 }), points: t('orders.sheet.points', { points: points(value) }) }))}
        />
      )}
      <div className="flex flex-col gap-3 rounded bg-tcg-surface px-4 py-4">
        <p className="font-semibold text-tcg-heading">
          {t('orders.result.ct', { points: points(simulation.ct) })} · {levelText(result.level)}
        </p>
        <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
          <span className="font-semibold text-tcg-heading">{t('orders.result.commission')}</span>
          <span className="text-2xl font-semibold text-tcg-primary tabular-nums">{money(result.amount)}</span>
        </div>
        {fastTrack && (
          <>
            <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
              <span className="font-semibold text-tcg-heading">{t('orders.result.fastTrack')}</span>
              <span className="text-2xl font-semibold text-tcg-primary tabular-nums">{money(fastTrack.bonus)}</span>
            </div>
            <p className="text-sm">
              {!fastTrack.met
                ? t('orders.result.fastTrackOut')
                : fastTrack.next
                  ? fastTrack.next.partners === 0
                    ? t('orders.result.fastTrackNextSolo', { level: fastTrack.next.level, amount: money(fastTrack.next.amount) })
                    : t('orders.result.fastTrackNext', { level: fastTrack.next.level, count: fastTrack.next.partners, amount: money(fastTrack.next.amount) })
                  : ''}
            </p>
            <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1 border-t border-tcg-surface-strong pt-3">
              <span className="text-lg font-semibold text-tcg-heading">{t('orders.result.total')}</span>
              <span className="text-3xl font-semibold text-tcg-primary tabular-nums sm:text-4xl">{money(total)}</span>
            </div>
          </>
        )}
        {result.payout === 'voucher' && market.payoutThreshold !== null && <p className="text-sm">{t('result.notes.voucher', { threshold: money(market.payoutThreshold) })}</p>}
      </div>
      {dates && <p className="font-semibold text-tcg-heading">{t('orders.result.dates', dates)}</p>}

      {withoutFounder && founderSet && (
        <div className="flex flex-col gap-2">
          <h3 className="text-lg">{t('orders.comparison.title')}</h3>
          <table className="w-full text-left text-sm tabular-nums">
            <thead>
              <tr className="border-b border-tcg-surface-strong">
                <th scope="col" className="py-2 pr-2" />
                <th scope="col" className="py-2 pr-2">{t('orders.comparison.without')}</th>
                <th scope="col" className="py-2">{t('orders.comparison.with')}</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['ct', points(withoutFounder.simulation.ct), points(simulation.ct)],
                ['level', levelText(withoutFounder.simulation.result.level), levelText(result.level)],
                ['commission', money(withoutFounder.simulation.result.amount), money(result.amount)],
                ['fastTrack', money(withoutFounder.fastTrack?.bonus ?? 0), money(fastTrack?.bonus ?? 0)],
                ['total', money(withoutFounder.simulation.result.amount + (withoutFounder.fastTrack?.bonus ?? 0)), money(total)],
              ].map(([row, a, b]) => (
                <tr key={row} className="border-b border-tcg-surface-strong last:border-0">
                  <th scope="row" className="py-2 pr-2 font-semibold">{t(`orders.comparison.${row}`)}</th>
                  <td className="py-2 pr-2">{a}</td>
                  <td className="py-2 font-semibold text-tcg-primary">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="font-semibold text-tcg-heading">
            {t('orders.comparison.difference', { amount: money(total - withoutFounder.simulation.result.amount - (withoutFounder.fastTrack?.bonus ?? 0)) })}
          </p>
        </div>
      )}
    </section>
  )
}
