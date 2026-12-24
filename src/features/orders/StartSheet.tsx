import { useTranslation } from 'react-i18next'
import type { Market } from '../../domain/commission'
import { BUSINESS_BOOSTER_EXTRAS, FAST_TRACK_TABLE_EUR, STARTER_SET_CONTENTS, STARTER_SETS, type Product, type StarterOutcome, type StarterSetId } from '../../domain/orders'
import { formatAmount, formatPoints } from '../../shared/format'
import type { SheetContact } from '../../state/sheet-contact'
import { SheetFooter } from './SheetFooter'
import { productImage } from './product-images'
import { ProductThumb } from './ProductThumb'
import { SheetHeader } from './SheetHeader'

interface StartSheetProps {
  market: Market
  /** The registration option chosen in the tab. */
  starter: StarterSetId
  comparison: Record<StarterSetId, StarterOutcome>
  /** Products of the new-partner promotion (D-034), Business Booster only. */
  promoGifts: readonly Product[]
  registration: string
  dates: { statement: string; payDate: string }
  /** The 8 Fast Track accounting months from the first statement, formatted short. */
  fastTrackMonths: readonly string[]
  prospectName: string
  contact: SheetContact
  today: Date
}

const sectionTitle = 'mb-1.5 text-[12pt] font-semibold uppercase tracking-wide text-tcg-heading'
const head = 'border border-tcg-border bg-tcg-surface-strong px-2 py-1 text-center text-[8pt] font-semibold uppercase text-tcg-heading'
const cell = 'border border-tcg-border px-2 py-1'
/** Example of the boost: level 4 with 2 partners in each of the first 4 statements (PO, 2026-12-17). */
const EXAMPLE_MONTHS = 4
const EXAMPLE_ROW = FAST_TRACK_TABLE_EUR.find((row) => row.level === EXAMPLE_MONTHS)!

/**
 * First page of the simulation PDF (D-033): what each registration option includes (team slide
 * S-18), the dates, the same scenario with each option and what the Fast Track can add. Neutral
 * tone; every figure is an estimate (BR-21).
 */
export function StartSheet(props: StartSheetProps) {
  const { t, i18n } = useTranslation(['calculator', 'common'])
  const locale = i18n.language
  const money = (value: number) => formatAmount(locale, value, props.market.currency)
  const points = (value: number) => formatPoints(locale, value)
  const { basic, businessBooster } = props.comparison
  const promoValue = Math.round(props.promoGifts.reduce((sum, product) => sum + product.price, 0) * 100) / 100
  // Several gifts take smaller photos and text, so the strip stays on one line.
  const manyGifts = props.promoGifts.length > 2
  const difference = Math.round((businessBooster.total - basic.total) * 100) / 100
  const chosen = (id: StarterSetId) => id === props.starter
  const columnTone = (id: StarterSetId) => (chosen(id) ? 'bg-tcg-accent/30 font-semibold text-tcg-heading' : '')
  const outcomes = [basic, businessBooster]
  const rows: readonly (readonly [string, (outcome: StarterOutcome) => string])[] = [
    ['rowInvestment', (o) => money(o.investment)],
    ['rowFounder', (o) => o.founderSet?.name.replace(/^Founder Bonus /, '') ?? t('orders.start.noFounder')],
    ...(props.promoGifts.length > 0
      ? [['rowPromo', (o: StarterOutcome) => (o.starter === 'businessBooster' ? t('orders.start.promoRowValue', { amount: money(promoValue) }) : t('orders.start.noFounder'))] as const]
      : []),
    ['rowCt', (o) => points(o.ct)],
    ['rowLevel', (o) => (o.level === null ? t('orders.result.noLevel') : t('orders.result.level', { level: o.level }))],
    ['rowCommission', (o) => money(o.commission)],
    ['rowFastTrack', (o) => money(o.fastTrack)],
  ]
  const timeline = [
    [t('orders.start.registration'), props.registration],
    [t('orders.start.statement'), props.dates.statement],
    [t('orders.start.pay'), t('orders.start.payValue', { date: props.dates.payDate })],
    chosen('businessBooster')
      ? [t('orders.start.fastTrack'), `${props.fastTrackMonths[0] ?? ''} – ${props.fastTrackMonths.at(-1) ?? ''}`]
      : [t('orders.start.fastTrack'), t('orders.start.noFastTrack')],
  ] as const

  return (
    <article className="flex flex-col gap-3 text-[9pt] leading-snug">
      <SheetHeader title={t('orders.start.title')} prospectName={props.prospectName} registration={props.registration} contact={props.contact} today={props.today} />

      <section className="grid break-inside-avoid grid-cols-2 gap-4">
        {STARTER_SETS.map((set) => (
          <div key={set.id} className={`flex flex-col gap-1 rounded px-4 py-2 ${chosen(set.id) ? 'border-2 border-tcg-accent bg-tcg-accent/10' : 'border border-tcg-border'}`}>
            <div className="flex items-start justify-between gap-2">
              <h2 className="text-[12pt] leading-tight">{t(`orders.modality.${set.id}`)}</h2>
              <span className="text-[14pt] font-semibold text-tcg-primary tabular-nums">{money(set.price)}</span>
            </div>
            {chosen(set.id) && <p className="self-start rounded bg-tcg-accent px-2 text-[8pt] font-semibold uppercase text-tcg-heading">{t('orders.start.chosen')}</p>}
            <p className="text-[8pt] font-semibold uppercase tracking-wide">{t('orders.start.includes')}</p>
            <ul className="flex list-disc flex-col pl-4">
              {STARTER_SET_CONTENTS[set.id].map((item) => (
                <li key={item} className={BUSINESS_BOOSTER_EXTRAS.includes(item) ? 'font-semibold text-tcg-heading' : undefined}>
                  {t(`orders.start.items.${item}`)}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {props.promoGifts.length > 0 && (
        <section className="flex break-inside-avoid flex-wrap items-center gap-x-4 gap-y-1 rounded border-2 border-tcg-accent px-4 py-1.5">
          <h2 className="text-[9pt] font-semibold uppercase tracking-wide text-tcg-primary">{t('orders.start.promoTitle')}</h2>
          {props.promoGifts.map((product, index) => (
            <span key={`${product.id}-${index}`} className="flex items-center gap-1.5">
              <ProductThumb src={productImage(product.id)} name={product.name} className={manyGifts ? 'size-6' : 'size-8'} />
              <span className={`leading-tight ${manyGifts ? 'text-[8pt]' : ''}`}>{product.name}</span>
            </span>
          ))}
          <span className="ml-auto font-semibold text-tcg-heading">{t('orders.start.promoValue', { amount: money(promoValue) })}</span>
        </section>
      )}

      <section className="break-inside-avoid">
        <h2 className={sectionTitle}>{t('orders.start.timelineTitle')}</h2>
        <ol className="grid grid-cols-4 gap-2">
          {timeline.map(([label, value], index) => (
            <li key={label} className="flex flex-col gap-0.5 border-t-4 border-tcg-primary pt-1.5">
              <span className="text-[8pt] font-semibold uppercase text-tcg-primary">
                {index + 1} · {label}
              </span>
              <span className="font-semibold text-tcg-heading">{value}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="break-inside-avoid">
        <h2 className={sectionTitle}>{t('orders.start.compareTitle')}</h2>
        <p className="mb-1.5">{t('orders.start.compareIntro')}</p>
        <table className="w-full table-fixed border-collapse tabular-nums">
          <thead>
            <tr>
              <th scope="col" className={`${head} w-[40%] text-left`} />
              {outcomes.map((o) => (
                <th key={o.starter} scope="col" className={`${head} ${chosen(o.starter) ? 'bg-tcg-accent' : ''}`}>
                  {t(`orders.modality.${o.starter}`)}
                  {chosen(o.starter) && <span className="block font-normal normal-case">{t('orders.start.chosen')}</span>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([key, value]) => (
              <tr key={key}>
                <th scope="row" className={`${cell} text-left font-semibold text-tcg-heading`}>{t(`orders.start.${key}`)}</th>
                {outcomes.map((o) => (
                  <td key={o.starter} className={`${cell} text-right ${columnTone(o.starter)}`}>{value(o)}</td>
                ))}
              </tr>
            ))}
            <tr className="text-[11pt]">
              <th scope="row" className={`${cell} text-left font-semibold text-tcg-heading`}>{t('orders.start.rowTotal')}</th>
              {outcomes.map((o) => (
                <td key={o.starter} className={`${cell} text-right font-semibold text-tcg-primary ${chosen(o.starter) ? 'bg-tcg-accent/30' : ''}`}>{money(o.total)}</td>
              ))}
            </tr>
          </tbody>
        </table>
        <p className="mt-1.5 font-semibold text-tcg-heading">
          {difference > 0 ? t('orders.start.differenceMore', { amount: money(difference) }) : t('orders.start.differenceNone')}
        </p>
      </section>

      <section className="flex break-inside-avoid flex-col gap-1.5 rounded border-l-4 border-tcg-accent bg-tcg-surface px-4 py-3">
        <h2 className="text-[12pt] font-semibold uppercase tracking-wide text-tcg-heading">{t('orders.start.boostTitle')}</h2>
        <p>{t('orders.start.boostText', { max: money(FAST_TRACK_TABLE_EUR.at(-1)!.amount) })}</p>
        <p className="font-semibold text-tcg-heading">
          {t('orders.start.boostExample', {
            level: EXAMPLE_ROW.level,
            partners: EXAMPLE_ROW.partners,
            months: EXAMPLE_MONTHS,
            amount: money(EXAMPLE_ROW.amount),
            total: money(EXAMPLE_ROW.amount * EXAMPLE_MONTHS),
          })}
        </p>
        <p className="text-[8pt]">{t('orders.start.boostNote')}</p>
      </section>

      <section className="break-inside-avoid rounded border border-tcg-border px-4 py-2 text-[8.5pt]">
        <h2 className="text-[9pt] font-semibold uppercase tracking-wide text-tcg-heading">{t('orders.start.roiTitle')}</h2>
        <p>{t('orders.start.roiText')}</p>
      </section>

      <SheetFooter factor={money(props.market.pointsFactor)} />
    </article>
  )
}
