import { useTranslation } from 'react-i18next'
import type { Market } from '../../domain/commission'
import { FAST_TRACK_TABLE_EUR, findProduct, type FastTrackMonth, type FounderSet, type OrderLine, type OrderSimulation, type StartingCost } from '../../domain/orders'
import { formatAmount, formatPoints, formatRate } from '../../shared/format'
import type { SheetContact } from '../../state/sheet-contact'
import { founderImage, productImage } from './product-images'
import { ProductThumb } from './ProductThumb'
import { SheetFooter } from './SheetFooter'
import { SheetHeader } from './SheetHeader'
import { TeamDiagram } from './TeamDiagram'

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

const sectionTitle = 'mb-1 text-[10pt] font-semibold uppercase tracking-wide text-tcg-heading'
const head = 'border border-tcg-border bg-tcg-surface-strong px-2 py-0.5 text-center text-[7.5pt] font-semibold uppercase text-tcg-heading'
const cell = 'border border-tcg-border px-2 py-0.5'
const rowHead = `${cell} text-left font-semibold text-tcg-heading`

/**
 * Printable A4 landscape sheet of a prospect simulation (D-028, D-029), laid out like the team's
 * own handout: products with photos (own consumption, customer sales, total CT), commissions,
 * team and the Fast Track table. Neutral tone (PO, 2026-12-14).
 */
export function SimulationSheet(props: SimulationSheetProps) {
  const { simulation, market, orders, starter, founderSet, fastTrack, withoutFounder, cost } = props
  const { t, i18n } = useTranslation(['calculator', 'common'])
  const locale = i18n.language
  const money = (value: number) => formatAmount(locale, value, market.currency)
  const points = (value: number) => formatPoints(locale, value)
  const pointsText = (value: number) => t('orders.sheet.points', { points: points(value) })
  const { result } = simulation
  const factor = result.pointsFactor
  const total = result.amount + (fastTrack?.bonus ?? 0)
  const levelText = (level: number | null) => (level === null ? t('orders.result.noLevel') : t('orders.result.level', { level }))
  const lines = orders.flatMap((line) => {
    const product = findProduct(line.productId)
    return product && line.quantity > 0 ? [{ product, quantity: line.quantity }] : []
  })
  const teamRows = result.generations.filter((generation) => generation.volume > 0)
  const investmentParts = [`${starter.name} ${money(starter.price)}`, ...(founderSet ? [`${founderSet.name} ${money(founderSet.price)}`] : [])].join(' + ')
  const centre = props.prospectName.trim() || t('orders.sheet.newPartner')

  return (
    <article className="flex flex-col gap-2 text-[8pt] leading-tight">
      <SheetHeader title={t('orders.sheet.title')} prospectName={props.prospectName} registration={props.registration} contact={props.contact} today={props.today} />

      <div className="grid grid-cols-[1.3fr_1fr] gap-5">
        <div className="flex flex-col gap-2">
          <section>
            <h2 className={sectionTitle}>{t('orders.sheet.firstMonth', { statement: props.dates.statement })}</h2>
            <table className="w-full table-fixed border-collapse tabular-nums">
              <thead>
                <tr>
                  <th scope="col" className={`${head} w-[24%]`}>{t('orders.sheet.own')}</th>
                  <th scope="col" className={head}>{t('orders.sheet.sales')}</th>
                  <th scope="col" className={`${head} w-[14%]`}>{t('orders.sheet.vcTotal')}</th>
                </tr>
              </thead>
              <tbody>
                <tr className="align-top">
                  <td className={cell}>
                    <div className="flex flex-col items-center gap-1 text-center">
                      {founderSet ? (
                        <>
                          <ProductThumb src={founderImage(founderSet.id)} name={founderSet.name} className="h-16 w-28" />
                          <span className="italic">{founderSet.name}</span>
                          <span className="font-semibold">{money(founderSet.price)}</span>
                        </>
                      ) : (
                        <span className="italic">{t('orders.founder.none')}</span>
                      )}
                      <span className="text-[7.5pt]">
                        {starter.name} · {money(starter.price)}
                      </span>
                    </div>
                  </td>
                  <td className={cell}>
                    <ul className="grid grid-cols-2 gap-x-2 gap-y-0.5">
                      {lines.map(({ product, quantity }, index) => (
                        <li key={`${product.id}-${index}`} className="flex items-center gap-2">
                          <ProductThumb src={productImage(product.id)} name={product.name} className="size-10" />
                          <span className="flex flex-col">
                            <span className="font-semibold text-tcg-heading">{t('orders.sheet.lineCaption', { quantity, name: product.name })}</span>
                            <span>{pointsText(Math.round(product.points * quantity * 100) / 100)}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                    {lines.length === 0 && <span className="italic">—</span>}
                  </td>
                  <td rowSpan={2} className={`${cell} bg-tcg-surface text-center align-middle`}>
                    <span className="block text-[14pt] font-semibold text-tcg-primary">{points(simulation.ct)}</span>
                    <span className="block">{t('orders.sheet.pointsUnit')}</span>
                    <span className="mt-1 inline-block rounded bg-tcg-heading px-2 py-0.5 font-semibold text-white">{levelText(result.level)}</span>
                  </td>
                </tr>
                <tr className="text-center">
                  <td className={cell}>
                    <span className="block font-semibold text-tcg-heading">{points(simulation.founderPoints)}</span>
                    <span>{t('orders.sheet.pointsUnit')}</span>
                  </td>
                  <td className={cell}>
                    <span className="block font-semibold text-tcg-heading">{points(simulation.customerPoints)}</span>
                    <span>{t('orders.sheet.salesAmount', { amount: money(simulation.customerRevenue) })}</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </section>

          <section>
            <h2 className={sectionTitle}>{t('orders.sheet.commissionsTitle')}</h2>
            <table className="w-full border-collapse tabular-nums">
              <tbody>
                <tr>
                  <th scope="row" className={rowHead}>{t('orders.sheet.ownRow', { points: points(result.ownVolume), rate: formatRate(locale, result.ownRate) })}</th>
                  <td className={`${cell} text-right`}>{money(result.ownPoints * factor)}</td>
                </tr>
                {teamRows.map((generation) => (
                  <tr key={generation.generation}>
                    <th scope="row" className={rowHead}>
                      {t('orders.sheet.teamRow', { generation: generation.generation, points: points(generation.volume), rate: formatRate(locale, generation.rate) })}
                    </th>
                    <td className={`${cell} text-right`}>{money(generation.points * factor)}</td>
                  </tr>
                ))}
                {fastTrack && (
                  <tr className="text-tcg-primary">
                    <th scope="row" className={`${rowHead} text-tcg-primary`}>{t('orders.result.fastTrack')}</th>
                    <td className={`${cell} text-right font-semibold`}>+ {money(fastTrack.bonus)}</td>
                  </tr>
                )}
                <tr className="border-t-[3px] border-tcg-primary">
                  <th scope="row" className={`${rowHead} text-[10pt] text-tcg-primary`}>{t('orders.result.total')}</th>
                  <td className={`${cell} text-right text-[13pt] font-semibold text-tcg-primary`}>{money(total)}</td>
                </tr>
                <tr>
                  <th scope="row" className={`${cell} text-left font-normal`}>{t('orders.sheet.investmentRow', { parts: investmentParts })}</th>
                  <td className={`${cell} text-right`}>{money(cost.investment)}</td>
                </tr>
                <tr className="bg-tcg-surface">
                  <th scope="row" className={rowHead}>{t(cost.finalCost >= 0 ? 'orders.sheet.finalCostRow' : 'orders.sheet.surplusRow')}</th>
                  <td className={`${cell} text-right text-[11pt] font-semibold text-tcg-heading`}>{money(Math.abs(cost.finalCost))}</td>
                </tr>
              </tbody>
            </table>
            <p className="mt-1 font-semibold text-tcg-heading">
              {cost.finalCost >= 0
                ? t('orders.sheet.covers', { earnings: money(cost.earnings), investment: money(cost.investment), finalCost: money(cost.finalCost) })
                : t('orders.sheet.exceeds', { investment: money(cost.investment), surplus: money(-cost.finalCost) })}
            </p>
          </section>
        </div>

        <div className="flex flex-col gap-2">
          {simulation.partnerPoints.length > 0 && (
            <section>
              <h2 className={sectionTitle}>{t('orders.sheet.teamTitle')}</h2>
              <TeamDiagram
                centre={centre}
                centrePoints={pointsText(simulation.ct)}
                partners={simulation.partnerPoints.map((value, index) => ({ label: t('orders.partners.name', { number: index + 1 }), points: pointsText(value) }))}
              />
            </section>
          )}

          {fastTrack && (
            <section>
              <h2 className={sectionTitle}>{t('orders.sheet.fastTrackTitle')}</h2>
              <table className="w-full border-collapse text-center tabular-nums">
                <thead>
                  <tr>
                    <th scope="col" className={head}>{t('orders.sheet.ftLevel')}</th>
                    <th scope="col" className={head}>{t('orders.sheet.ftPartners')}</th>
                    <th scope="col" className={head}>{t('orders.sheet.ftAmount')}</th>
                    <th scope="col" className="w-[30%]" />
                  </tr>
                </thead>
                <tbody>
                  {FAST_TRACK_TABLE_EUR.map((row) => {
                    const reached = fastTrack.bonus === row.amount
                    return (
                      <tr key={row.amount} className={reached ? 'bg-tcg-accent font-semibold text-tcg-heading' : undefined}>
                        <td className={cell}>{row.level}</td>
                        <td className={cell}>{row.partners}</td>
                        <td className={`${cell} text-right`}>{money(row.amount)}</td>
                        <td className="bg-white pl-2 text-left font-semibold text-tcg-heading">{reached && `◀ ${t('orders.sheet.ftReached')}`}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
              <p className="mt-0.5">
                {!fastTrack.met
                  ? t('orders.sheet.ftOut')
                  : fastTrack.next &&
                    (fastTrack.next.partners === 0
                      ? t('orders.result.fastTrackNextSolo', { level: fastTrack.next.level, amount: money(fastTrack.next.amount) })
                      : t('orders.result.fastTrackNext', { level: fastTrack.next.level, count: fastTrack.next.partners, amount: money(fastTrack.next.amount) }))}
              </p>
              <p className="mt-0.5 text-[7.5pt]">{t('orders.sheet.ftNote')}</p>
            </section>
          )}

          {withoutFounder && founderSet && (
            <section>
              <h2 className={sectionTitle}>{t('orders.comparison.title')}</h2>
              <table className="w-full border-collapse tabular-nums">
                <thead>
                  <tr>
                    <th scope="col" className={head} />
                    <th scope="col" className={head}>{t('orders.comparison.without')}</th>
                    <th scope="col" className={head}>{t('orders.comparison.with')}</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['ct', points(withoutFounder.simulation.ct), points(simulation.ct)],
                    ['level', levelText(withoutFounder.simulation.result.level), levelText(result.level)],
                    ['total', money(withoutFounder.simulation.result.amount + (withoutFounder.fastTrack?.bonus ?? 0)), money(total)],
                  ].map(([row, without, withSet]) => (
                    <tr key={row}>
                      <th scope="row" className={rowHead}>{t(`orders.comparison.${row}`)}</th>
                      <td className={`${cell} text-right`}>{without}</td>
                      <td className={`${cell} text-right font-semibold text-tcg-primary`}>{withSet}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}
        </div>
      </div>

      <SheetFooter notes={[t('orders.result.dates', props.dates), t('orders.sheet.firstStatementNote'), t('orders.sheet.factor', { value: money(factor) })]} />
    </article>
  )
}
