import { useTranslation } from 'react-i18next'
import freshDateSet from '../../assets/fresh-date-set-es.webp'
import type { Market } from '../../domain/commission'
import type { FounderOption } from '../../domain/orders'
import { formatAmount, formatPoints } from '../../shared/format'
import type { SheetContact } from '../../state/sheet-contact'
import { founderImage } from './product-images'
import { ProductThumb } from './ProductThumb'
import { SheetFooter } from './SheetFooter'
import { SheetHeader } from './SheetHeader'

interface FounderOptionsSheetProps {
  options: readonly FounderOption[]
  market: Market
  starter: { name: string; price: number }
  /** Founder Bonus Set chosen in the simulation, highlighted. */
  selectedId: string
  registration: string
  prospectName: string
  contact: SheetContact
  today: Date
}

const cell = 'border border-tcg-border px-2 py-1.5'

/** Printable sheet «Compara las opciones de inicio»: every Founder Bonus Set on its own, with photos where available (D-028, D-029). */
export function FounderOptionsSheet({ options, market, starter, selectedId, registration, prospectName, contact, today }: FounderOptionsSheetProps) {
  const { t, i18n } = useTranslation(['calculator', 'common'])
  const locale = i18n.language
  const money = (value: number) => formatAmount(locale, value, market.currency)
  const giftValue = new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(169)
  const columns = ['set', 'price', 'points', 'level', 'investment', 'commission', 'finalCost'] as const

  return (
    <article className="flex flex-col gap-3 text-[9.5pt] leading-snug">
      <SheetHeader title={t('orders.sheet.foundersTitle')} prospectName={prospectName} registration={registration} contact={contact} today={today} />
      <div className="flex break-inside-avoid items-center gap-4 rounded border border-tcg-primary bg-tcg-surface px-3 py-2">
        <strong className="shrink-0 text-[13pt] text-tcg-primary">{t('orders.sheet.foundersSaving')}</strong>
        <div className="border-l border-tcg-border pl-4">
          <p>{t('orders.sheet.foundersDiscount')}</p>
          {market.country === 'ES' && <p className="font-semibold text-tcg-heading">{t('orders.sheet.foundersGift', { value: giftValue })}</p>}
        </div>
        {market.country === 'ES' && <img src={freshDateSet} alt="FRESH Date Set ES" className="size-24 shrink-0 object-contain" />}
      </div>
      <p>{t('orders.sheet.foundersIntro', { starter: starter.name, price: money(starter.price) })}</p>
      <table className="w-full border-collapse text-left tabular-nums">
        <thead>
          <tr className="bg-tcg-surface-strong text-tcg-heading">
            {columns.map((column) => (
              <th key={column} scope="col" className={`border border-tcg-border px-2 py-1.5 align-bottom text-[8pt] uppercase ${column === 'set' ? '' : 'text-right'}`}>
                {t(`orders.sheet.column.${column}`)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {options.map((option) => (
            <tr key={option.set.id} className={`break-inside-avoid ${option.set.id === selectedId ? 'bg-tcg-accent/40 font-semibold' : ''}`}>
              <th scope="row" className={`${cell} font-semibold text-tcg-heading`}>
                <span className="flex items-center gap-3">
                  <ProductThumb src={founderImage(option.set.id)} name={option.set.name} className="h-16 w-28" />
                  <span>{option.set.name}</span>
                </span>
              </th>
              <td className={`${cell} text-right`}>{money(option.set.price)}</td>
              <td className={`${cell} text-right`}>{formatPoints(locale, option.set.points)}</td>
              <td className={`${cell} text-right`}>{option.level === null ? '–' : option.level}</td>
              <td className={`${cell} text-right`}>{money(option.investment)}</td>
              <td className={`${cell} text-right`}>{money(option.earnings)}</td>
              <td className={`${cell} text-right text-[11pt] font-semibold text-tcg-primary`}>{money(option.finalCost)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <ul className="flex list-disc flex-col gap-1 pl-5">
        <li>{t('orders.sheet.foundersFormula', { starter: starter.name })}</li>
        <li>{t('orders.sheet.foundersMore')}</li>
      </ul>
      <SheetFooter factor={money(market.pointsFactor)} />
    </article>
  )
}
