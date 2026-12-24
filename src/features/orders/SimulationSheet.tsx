import { useTranslation } from 'react-i18next'
import type { Market } from '../../domain/commission'
import {
  FAST_TRACK_MONTHS,
  FAST_TRACK_TABLE_EUR,
  fastTrackRequirement,
  findProduct,
  partnerPoints,
  PLAN_LEVEL,
  type FastTrackMonth,
  type FastTrackPlan,
  type FounderSet,
  type OrderLine,
  type OrderSimulation,
  type StartingCost,
} from '../../domain/orders'
import { formatAmount, formatPoints, formatRate } from '../../shared/format'
import type { SheetContact } from '../../state/sheet-contact'
import { founderImage, productImage } from './product-images'
import { planStep } from './plan-text'
import { ProductThumb } from './ProductThumb'
import { scenarioParts } from './scenario'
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
  cost: StartingCost
  registration: string
  dates: { statement: string; payDate: string }
  /** The 8 Fast Track accounting months from the first statement, formatted short. */
  fastTrackMonths: readonly string[]
  /** Registration month, formatted short. */
  registrationShort: string
  /** Fast Track plan (PF-10, D-030): replaces the month-by-month minimums. */
  plan: FastTrackPlan | null
  /** Euros per point of the example orders, to express the plan's points as sales. */
  euroPerPoint: number
  prospectName: string
  contact: SheetContact
  today: Date
}

const sectionTitle = 'mb-1.5 text-[12pt] font-semibold uppercase tracking-wide text-tcg-heading'
const headBase = 'border border-tcg-border px-2 py-1 text-center text-[8pt] font-semibold uppercase text-tcg-heading'
const head = `${headBase} bg-tcg-surface-strong`
const cell = 'border border-tcg-border px-2 py-1'
const rowHead = `${cell} text-left font-semibold text-tcg-heading`
const tight = 'border border-tcg-border px-2 text-[8pt] leading-tight'
const MONTHS = Array.from({ length: FAST_TRACK_MONTHS }, (_, index) => index + 1)

/**
 * Printable A4 portrait sheet of a prospect simulation (D-028, D-029), laid out like the team's
 * own handout: products with photos (own consumption, customer sales, total CT), commissions,
 * team and Fast Track by month. Neutral tone and little text (PO, 2026-12-14).
 */
/** Above this many order lines the products are listed in three columns with smaller photos. */
export const DENSE_LINES = 6

export function SimulationSheet(props: SimulationSheetProps) {
  const { simulation, market, orders, starter, founderSet, fastTrack, cost } = props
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
  // Many order lines go in three narrower columns, so the sheet still fits on one page.
  const dense = lines.length > DENSE_LINES
  const teamRows = result.generations.filter((generation) => generation.volume > 0)
  const hasTeam = simulation.partnerPoints.length > 0
  const centre = props.prospectName.trim() || t('orders.sheet.newPartner')
  const scenario = scenarioParts((key, options) => t(key, options), {
    starter: starter.name,
    founderSetName: founderSet?.name ?? null,
    sales: simulation.customerRevenue > 0 ? money(simulation.customerRevenue) : null,
    activePartners: simulation.partnerPoints.length,
  })
  const plan = fastTrack ? props.plan : null
  if (plan) scenario.push(t('orders.sheet.scenarioPlan', { count: plan.months }))
  const planLast = plan?.rows.at(-1) ?? null
  const planSum = (value: (row: FastTrackPlan['rows'][number]) => number) => Math.round((plan?.rows ?? []).reduce((sum, row) => sum + value(row), 0) * 100) / 100
  const highlighted = planLast ? planLast.fastTrack.bonus : fastTrack?.bonus

  return (
    <article className="flex flex-col gap-3 text-[9pt] leading-snug">
      <SheetHeader title={t('orders.sheet.title')} prospectName={props.prospectName} registration={props.registration} contact={props.contact} today={props.today} />

      <section className="break-inside-avoid rounded border-l-4 border-tcg-primary bg-tcg-surface px-4 py-1.5">
        <h2 className="text-[8pt] font-semibold uppercase tracking-wide text-tcg-primary">{t('orders.sheet.scenarioTitle')}</h2>
        <p className="text-[10.5pt] font-semibold text-tcg-heading">{scenario.join(' · ')}</p>
        <p className="text-[8pt]">{t('orders.sheet.firstMonthHelp', { payDate: props.dates.payDate })}</p>
      </section>

      <section className="break-inside-avoid">
        <h2 className={sectionTitle}>{t('orders.sheet.firstMonth', { statement: props.dates.statement })}</h2>
        <table className="w-full table-fixed border-collapse tabular-nums">
          <thead>
            <tr>
              <th scope="col" className={`${head} ${dense ? 'w-[19%]' : 'w-[27%]'}`}>{t('orders.sheet.own')}</th>
              <th scope="col" className={head}>{t('orders.sheet.sales')}</th>
              <th scope="col" className={`${head} ${dense ? 'w-[13%]' : 'w-[17%]'}`}>{t('orders.sheet.vcTotal')}</th>
            </tr>
          </thead>
          <tbody>
            <tr className="align-top">
              <td className={`${cell} py-2`}>
                <div className="flex flex-col items-center gap-1 text-center">
                  {founderSet ? (
                    <>
                      <ProductThumb src={founderImage(founderSet.id)} name={founderSet.name} className={dense ? 'h-12 w-20' : 'h-16 w-28'} />
                      <span className="italic">{founderSet.name}</span>
                      <span className="font-semibold">{money(founderSet.price)}</span>
                    </>
                  ) : (
                    <span className="italic">{t('orders.founder.none')}</span>
                  )}
                </div>
              </td>
              <td className={`${cell} py-2`}>
                <ul className={`grid gap-x-3 gap-y-1 ${dense ? 'grid-cols-3 text-[8pt] leading-tight' : 'grid-cols-2'}`}>
                  {lines.map(({ product, quantity }, index) => (
                    <li key={`${product.id}-${index}`} className="flex items-center gap-2">
                      <ProductThumb src={productImage(product.id)} name={product.name} className={dense ? 'size-8' : 'size-12'} />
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
                <span className={`block font-semibold text-tcg-primary ${dense ? 'text-[12pt]' : 'text-[16pt]'}`}>{points(simulation.ct)}</span>
                <span className="block">{t('orders.sheet.pointsUnit')}</span>
                <span className="mt-2 inline-block rounded bg-tcg-heading px-2 py-0.5 font-semibold text-white">{levelText(result.level)}</span>
              </td>
            </tr>
            <tr className="text-center">
              <td className={cell}>
                <span className="font-semibold text-tcg-heading">{pointsText(simulation.founderPoints)}</span>
              </td>
              <td className={cell}>
                <span className="font-semibold text-tcg-heading">{pointsText(simulation.customerPoints)}</span>
                {' · '}
                {t('orders.sheet.salesAmount', { amount: money(simulation.customerRevenue) })}
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <div className={hasTeam ? 'grid grid-cols-[1.2fr_1fr] items-start gap-6' : ''}>
        <section className="break-inside-avoid">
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
                <tr>
                  <th scope="row" className={`${rowHead} text-tcg-primary`}>{t('orders.result.fastTrack')}</th>
                  <td className={`${cell} text-right font-semibold text-tcg-primary`}>+ {money(fastTrack.bonus)}</td>
                </tr>
              )}
              <tr className="border-t-[3px] border-tcg-primary">
                <th scope="row" className={`${rowHead} text-[11pt] text-tcg-primary`}>{t('orders.result.total')}</th>
                <td className={`${cell} text-right text-[15pt] font-semibold text-tcg-primary`}>{money(total)}</td>
              </tr>
              <tr>
                <th scope="row" className={`${cell} text-left font-normal`}>{t('orders.sheet.investmentRow')}</th>
                <td className={`${cell} text-right`}>{money(cost.investment)}</td>
              </tr>
              <tr className="bg-tcg-surface">
                <th scope="row" className={rowHead}>{t(cost.finalCost >= 0 ? 'orders.sheet.finalCostRow' : 'orders.sheet.surplusRow')}</th>
                <td className={`${cell} text-right text-[12pt] font-semibold text-tcg-heading`}>{money(Math.abs(cost.finalCost))}</td>
              </tr>
            </tbody>
          </table>
        </section>

        {hasTeam && (
          <section className="break-inside-avoid">
            <h2 className={sectionTitle}>{t('orders.sheet.teamTitle')}</h2>
            <TeamDiagram
              centre={centre}
              centrePoints={pointsText(simulation.ct)}
              partners={simulation.partnerPoints.map((value, index) => ({ label: t('orders.partners.name', { number: index + 1 }), points: pointsText(value) }))}
            />
          </section>
        )}
      </div>

      {fastTrack && (
        <section className="break-inside-avoid">
          <h2 className={sectionTitle}>{t('orders.sheet.fastTrackTitle')}</h2>
          {plan ? (
            <>
              <h3 className="mb-1 text-[10pt] font-semibold text-tcg-heading">{t('orders.sheet.planTitle')}</h3>
              <table className="w-full border-collapse tabular-nums">
                <thead>
                  <tr>
                    <th scope="col" className={`${head} w-[12%]`}>{t('orders.sheet.ftMonth')}</th>
                    <th scope="col" className={head}>{t('orders.sheet.planTodo')}</th>
                    <th scope="col" className={`${head} w-[9%]`}>{t('orders.sheet.planActive')}</th>
                    <th scope="col" className={`${head} w-[9%]`}>{t('orders.sheet.planLevel')}</th>
                    <th scope="col" className={`${head} w-[12%]`}>{t('orders.sheet.planCommission')}</th>
                    <th scope="col" className={`${head} w-[11%]`}>{t('orders.sheet.planBonus')}</th>
                    <th scope="col" className={`${head} w-[12%]`}>{t('orders.sheet.planRowTotal')}</th>
                  </tr>
                </thead>
                <tbody>
                  {plan.rows.map((row) => {
                    const last = row.month === plan.months
                    const tone = last ? 'bg-tcg-accent/40 font-semibold text-tcg-heading' : ''
                    return (
                      <tr key={row.month} className={tone}>
                        <th scope="row" className={`${cell} text-left`}>
                          <span className="block font-semibold text-tcg-heading">{row.month}</span>
                          <span className="block text-[8pt] font-normal">{props.fastTrackMonths[row.month - 1]}</span>
                        </th>
                        <td className={cell}>{planStep((key, options) => t(key, options), row, { points, money }, props.euroPerPoint)}</td>
                        <td className={`${cell} text-center`}>{row.activePartners}</td>
                        <td className={`${cell} text-center`}>{row.commission.level === null ? t('orders.result.noLevel') : t('orders.sheet.planLevelValue', { level: row.commission.level })}</td>
                        <td className={`${cell} text-right`}>{money(row.commission.amount)}</td>
                        <td className={`${cell} text-right`}>{money(row.fastTrack.bonus)}</td>
                        <td className={`${cell} text-right font-semibold text-tcg-heading`}>{money(row.commission.amount + row.fastTrack.bonus)}</td>
                      </tr>
                    )
                  })}
                </tbody>
                <tfoot>
                  <tr className="text-[10pt]">
                    <th scope="row" colSpan={4} className={`${cell} text-right font-semibold text-tcg-heading`}>{t('orders.sheet.planTotalRow', { count: plan.months })}</th>
                    <td className={`${cell} text-right font-semibold`}>{money(planSum((row) => row.commission.amount))}</td>
                    <td className={`${cell} bg-tcg-accent text-right font-semibold text-tcg-heading`}>{money(planSum((row) => row.fastTrack.bonus))}</td>
                    <td className={`${cell} text-right font-semibold text-tcg-primary`}>{money(planSum((row) => row.commission.amount + row.fastTrack.bonus))}</td>
                  </tr>
                </tfoot>
              </table>
              <p className="mt-1 text-[8pt]">
                {t('orders.sheet.planStart', { month: props.registrationShort, points: points(simulation.partnerPoints[0] ?? 0) })}
              </p>
            </>
          ) : (
            <table className="w-full table-fixed border-collapse text-center tabular-nums">
              <thead>
                <tr>
                  <th scope="row" className={`${head} w-[24%] text-left`}>{t('orders.sheet.ftMonth')}</th>
                  {MONTHS.map((month, index) => (
                    <th key={month} scope="col" className={`${headBase} ${month === fastTrack.month ? 'bg-tcg-accent' : 'bg-tcg-surface-strong'}`}>
                      <span className="block text-[10pt]">{month}</span>
                      <span className="block font-normal normal-case">{props.fastTrackMonths[index]}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" className={rowHead}>{t('orders.sheet.ftMinLevel')}</th>
                  {MONTHS.map((month) => (
                    <td key={month} className={`${cell} ${month === fastTrack.month ? 'bg-tcg-accent/40 font-semibold' : ''}`}>{fastTrackRequirement(month).level}</td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className={rowHead}>{t('orders.sheet.ftPartners')}</th>
                  {MONTHS.map((month) => (
                    <td key={month} className={`${cell} ${month === fastTrack.month ? 'bg-tcg-accent/40 font-semibold' : ''}`}>{fastTrackRequirement(month).partners}</td>
                  ))}
                </tr>
              </tbody>
            </table>
          )}

          <div className="mt-2 grid grid-cols-[1fr_1fr] items-start gap-6">
            <table className="w-full border-collapse text-center tabular-nums">
              <thead>
                <tr>
                  <th scope="col" className={head}>{t('orders.sheet.ftLevel')}</th>
                  <th scope="col" className={head}>{t('orders.sheet.ftPartners')}</th>
                  <th scope="col" className={head}>{t('orders.sheet.ftAmount')}</th>
                </tr>
              </thead>
              <tbody>
                {FAST_TRACK_TABLE_EUR.map((row) => (
                  <tr key={row.amount} className={highlighted === row.amount ? 'bg-tcg-accent font-semibold text-tcg-heading' : undefined}>
                    <td className={tight}>{row.level}</td>
                    <td className={tight}>{row.partners}</td>
                    <td className={`${tight} text-right`}>{money(row.amount)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="flex flex-col gap-2 rounded border-2 border-tcg-accent px-4 py-3">
              {plan && planLast ? (
                <>
                  <p className="font-semibold text-tcg-heading">
                    {t('orders.sheet.planResult', {
                      count: plan.months,
                      label: props.fastTrackMonths[plan.months - 1] ?? '',
                      commission: money(planLast.commission.amount),
                      bonus: money(planLast.fastTrack.bonus),
                      amount: money(planLast.commission.amount + planLast.fastTrack.bonus),
                    })}
                  </p>
                  <p>{t('orders.sheet.planTotal', { count: plan.months, amount: money(plan.total) })}</p>
                  <p className="font-semibold text-tcg-primary">{t('orders.sheet.planDuplicate', { points: points(partnerPoints(market, PLAN_LEVEL)) })}</p>
                </>
              ) : (
                <>
                  <p className="font-semibold text-tcg-heading">
                    {fastTrack.met
                      ? t('orders.sheet.ftSummary', { month: props.fastTrackMonths[0], level: result.level ?? 0, count: simulation.partnerPoints.length, amount: money(fastTrack.bonus) })
                      : t('orders.sheet.ftOut')}
                  </p>
                  {fastTrack.met && fastTrack.next && (
                    <p>
                      {fastTrack.next.partners === 0
                        ? t('orders.result.fastTrackNextSolo', { level: fastTrack.next.level, amount: money(fastTrack.next.amount) })
                        : t('orders.result.fastTrackNext', { level: fastTrack.next.level, count: fastTrack.next.partners, amount: money(fastTrack.next.amount) })}
                    </p>
                  )}
                </>
              )}
            </div>
          </div>
        </section>
      )}

      <SheetFooter factor={money(factor)} />
    </article>
  )
}
