import { useTranslation } from 'react-i18next'
import type { Market } from '../../domain/commission'
import { FAST_TRACK_TABLE_EUR, findProduct, type FastTrackMonth, type FounderSet, type OrderLine, type OrderSimulation, type StartingCost } from '../../domain/orders'
import { formatAmount, formatPoints, formatRate } from '../../shared/format'
import type { SheetContact } from '../../state/sheet-contact'
import { SheetFooter } from './SheetFooter'
import { SheetHeader } from './SheetHeader'

interface SimulationSheetProps {
  simulation: OrderSimulation
  market: Market
  orders: readonly OrderLine[]
  starter: { name: string; price: number }
  founderSet: FounderSet | null
  fastTrack: FastTrackMonth | null
  withoutFounder: { simulation: OrderSimulation; fastTrack: FastTrackMonth | null } | null
  cost: StartingCost
  registration: string
  dates: { statement: string; payDate: string }
  prospectName: string
  contact: SheetContact
  today: Date
}

const sectionTitle = 'mb-1 text-[12pt] font-semibold text-tcg-heading'
const box = 'flex flex-col items-center justify-center rounded border border-tcg-border bg-tcg-surface px-3 py-2 text-center'
const cell = 'border-b border-tcg-surface-strong py-1 pr-2'

/** Printable A4 sheet of a prospect simulation (D-028), inspired by the team's own handouts. */
export function SimulationSheet(props: SimulationSheetProps) {
  const { simulation, market, orders, starter, founderSet, fastTrack, withoutFounder, cost } = props
  const { t, i18n } = useTranslation(['calculator', 'common'])
  const locale = i18n.language
  const money = (value: number) => formatAmount(locale, value, market.currency)
  const points = (value: number) => formatPoints(locale, value)
  const { result } = simulation
  const factor = result.pointsFactor
  const total = result.amount + (fastTrack?.bonus ?? 0)
  const levelText = (level: number | null) => (level === null ? t('orders.result.noLevel') : t('orders.result.level', { level }))
  const lines = orders.flatMap((line) => {
    const product = findProduct(line.productId)
    return product && line.quantity > 0 ? [{ product, quantity: line.quantity }] : []
  })
  const teamRows = result.generations.filter((generation) => generation.volume > 0)

  return (
    <article className="flex flex-col gap-4 text-[9.5pt] leading-snug">
      <SheetHeader title={t('orders.sheet.title')} prospectName={props.prospectName} registration={props.registration} contact={props.contact} today={props.today} />

      <section>
        <h2 className={sectionTitle}>{t('orders.sheet.start')}</h2>
        <p>
          {starter.name} · {money(starter.price)}
          {' · '}
          {founderSet ? t('orders.productOption', { name: founderSet.name, price: money(founderSet.price), points: points(founderSet.points) }) : t('orders.founder.none')}
        </p>
      </section>

      <section className="break-inside-avoid">
        <h2 className={sectionTitle}>{t('orders.sheet.vcTitle')}</h2>
        <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-stretch gap-2">
          <div className={box}>
            <span>{t('orders.sheet.own')}</span>
            <span className="text-[14pt] font-semibold text-tcg-heading">{t('orders.sheet.points', { points: points(simulation.founderPoints) })}</span>
          </div>
          <span className="self-center text-[16pt] font-semibold text-tcg-primary">+</span>
          <div className={box}>
            <span>{t('orders.sheet.sales')}</span>
            <span className="text-[14pt] font-semibold text-tcg-heading">{t('orders.sheet.points', { points: points(simulation.customerPoints) })}</span>
            <span>{t('orders.sheet.salesAmount', { amount: money(simulation.customerRevenue) })}</span>
          </div>
          <span className="self-center text-[16pt] font-semibold text-tcg-primary">=</span>
          <div className={`${box} border-tcg-primary bg-tcg-surface-strong`}>
            <span>{t('orders.sheet.vcTotal')}</span>
            <span className="text-[14pt] font-semibold text-tcg-primary">{t('orders.sheet.points', { points: points(simulation.ct) })}</span>
            <span className="font-semibold">{levelText(result.level)}</span>
          </div>
        </div>
      </section>

      {lines.length > 0 && (
        <section className="break-inside-avoid">
          <h2 className={sectionTitle}>{t('orders.sheet.ordersTitle')}</h2>
          <table className="w-full text-left tabular-nums">
            <thead>
              <tr>
                <th scope="col" className={cell}>{t('orders.sheet.product')}</th>
                <th scope="col" className={`${cell} text-right`}>{t('orders.quantity')}</th>
                <th scope="col" className={`${cell} text-right`}>{t('orders.sheet.amount')}</th>
                <th scope="col" className={`${cell} text-right`}>{t('orders.sheet.pointsColumn')}</th>
              </tr>
            </thead>
            <tbody>
              {lines.map(({ product, quantity }, index) => (
                <tr key={`${product.id}-${index}`}>
                  <td className={cell}>{product.name}</td>
                  <td className={`${cell} text-right`}>{quantity}</td>
                  <td className={`${cell} text-right`}>{money(product.price * quantity)}</td>
                  <td className={`${cell} text-right`}>{points(Math.round(product.points * quantity * 100) / 100)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {simulation.partnerPoints.length > 0 && (
        <section className="break-inside-avoid">
          <h2 className={sectionTitle}>{t('orders.sheet.teamTitle')}</h2>
          <div className="flex flex-col items-center gap-2">
            <span className="rounded-full bg-tcg-primary px-4 py-1 font-semibold text-white">{t('orders.sheet.you')}</span>
            <div className="flex flex-wrap justify-center gap-2">
              {simulation.partnerPoints.map((value, index) => (
                <div key={index} className={box}>
                  <span className="font-semibold text-tcg-heading">{t('orders.partners.name', { number: index + 1 })}</span>
                  <span>{t('orders.sheet.partnerPoints', { points: points(value) })}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="break-inside-avoid">
        <h2 className={sectionTitle}>{t('orders.sheet.commissionsTitle')}</h2>
        <table className="w-full text-left tabular-nums">
          <tbody>
            <tr>
              <th scope="row" className={`${cell} font-normal`}>{t('orders.sheet.ownRow', { points: points(result.ownVolume), rate: formatRate(locale, result.ownRate) })}</th>
              <td className={`${cell} text-right`}>{money(result.ownPoints * factor)}</td>
            </tr>
            {teamRows.map((generation) => (
              <tr key={generation.generation}>
                <th scope="row" className={`${cell} font-normal`}>
                  {t('orders.sheet.teamRow', { generation: generation.generation, points: points(generation.volume), rate: formatRate(locale, generation.rate) })}
                </th>
                <td className={`${cell} text-right`}>{money(generation.points * factor)}</td>
              </tr>
            ))}
            {fastTrack && (
              <tr>
                <th scope="row" className={`${cell} font-normal`}>{t('orders.result.fastTrack')}</th>
                <td className={`${cell} text-right`}>{money(fastTrack.bonus)}</td>
              </tr>
            )}
            <tr>
              <th scope="row" className="py-1 pr-2 text-[11pt] font-semibold text-tcg-heading">{t('orders.result.total')}</th>
              <td className="py-1 text-right text-[14pt] font-semibold text-tcg-primary">{money(total)}</td>
            </tr>
          </tbody>
        </table>
      </section>

      {withoutFounder && founderSet && (
        <section className="break-inside-avoid">
          <h2 className={sectionTitle}>{t('orders.comparison.title')}</h2>
          <table className="w-full text-left tabular-nums">
            <thead>
              <tr>
                <th scope="col" className={cell} />
                <th scope="col" className={`${cell} text-right`}>{t('orders.comparison.without')}</th>
                <th scope="col" className={`${cell} text-right`}>{t('orders.comparison.with')}</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['ct', points(withoutFounder.simulation.ct), points(simulation.ct)],
                ['level', levelText(withoutFounder.simulation.result.level), levelText(result.level)],
                ['total', money(withoutFounder.simulation.result.amount + (withoutFounder.fastTrack?.bonus ?? 0)), money(total)],
              ].map(([row, without, withSet]) => (
                <tr key={row}>
                  <th scope="row" className={cell}>{t(`orders.comparison.${row}`)}</th>
                  <td className={`${cell} text-right`}>{without}</td>
                  <td className={`${cell} text-right font-semibold text-tcg-primary`}>{withSet}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      <section className="break-inside-avoid rounded border-2 border-tcg-accent px-3 py-2">
        <h2 className={sectionTitle}>{t('orders.sheet.investmentTitle')}</h2>
        <p>
          {t('orders.sheet.investment', { starter: starter.name, starterPrice: money(starter.price), investment: money(cost.investment) })}
          {founderSet && ` ${t('orders.sheet.investmentFounder', { name: founderSet.name, price: money(founderSet.price) })}`}
        </p>
        <p className="font-semibold text-tcg-heading">
          {cost.finalCost >= 0
            ? t('orders.sheet.covers', { earnings: money(cost.earnings), investment: money(cost.investment), finalCost: money(cost.finalCost) })
            : t('orders.sheet.exceeds', { investment: money(cost.investment), surplus: money(-cost.finalCost) })}
        </p>
      </section>

      {fastTrack && (
        <section className="break-inside-avoid">
          <h2 className={sectionTitle}>{t('orders.sheet.fastTrackTitle')}</h2>
          <table className="w-full text-left tabular-nums">
            <thead>
              <tr>
                <th scope="col" className={cell}>{t('orders.sheet.ftLevel')}</th>
                <th scope="col" className={cell}>{t('orders.sheet.ftPartners')}</th>
                <th scope="col" className={`${cell} text-right`}>{t('orders.sheet.ftAmount')}</th>
              </tr>
            </thead>
            <tbody>
              {FAST_TRACK_TABLE_EUR.map((row) => {
                const reached = fastTrack.bonus === row.amount
                return (
                  <tr key={row.amount} className={reached ? 'bg-tcg-accent font-semibold text-tcg-heading' : undefined}>
                    <td className={`${cell} pl-1`}>{t('orders.result.level', { level: row.level })}</td>
                    <td className={cell}>{row.partners}</td>
                    <td className={`${cell} text-right`}>
                      {money(row.amount)}
                      {reached && ` · ${t('orders.sheet.ftReached')}`}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          <p className="mt-1">{t('orders.notes.fastTrack')}</p>
        </section>
      )}

      <SheetFooter
        notes={[
          t('orders.result.dates', props.dates),
          t('orders.notes.firstStatement'),
          t('orders.sheet.factor', { value: money(factor) }),
        ]}
      />
    </article>
  )
}
