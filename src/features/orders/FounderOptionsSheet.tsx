import { useTranslation } from 'react-i18next'
import type { Market } from '../../domain/commission'
import type { FounderOption } from '../../domain/orders'
import { formatAmount, formatPoints } from '../../shared/format'
import type { SheetContact } from '../../state/sheet-contact'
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

const cell = 'border-b border-tcg-surface-strong px-1 py-1.5'

/** Printable sheet «Compara las opciones de inicio»: every Founder Bonus Set on its own (D-028). */
export function FounderOptionsSheet({ options, market, starter, selectedId, registration, prospectName, contact, today }: FounderOptionsSheetProps) {
  const { t, i18n } = useTranslation(['calculator', 'common'])
  const locale = i18n.language
  const money = (value: number) => formatAmount(locale, value, market.currency)
  const columns = ['set', 'price', 'points', 'level', 'investment', 'commission', 'finalCost'] as const

  return (
    <article className="flex flex-col gap-4 text-[9.5pt] leading-snug">
      <SheetHeader title={t('orders.sheet.foundersTitle')} prospectName={prospectName} registration={registration} contact={contact} today={today} />
      <p>{t('orders.sheet.foundersIntro', { starter: starter.name, price: money(starter.price) })}</p>
      <table className="w-full text-left tabular-nums">
        <thead>
          <tr className="bg-tcg-primary text-white">
            {columns.map((column) => (
              <th key={column} scope="col" className={`px-1 py-1.5 align-bottom ${column === 'set' ? '' : 'text-right'}`}>
                {t(`orders.sheet.column.${column}`)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {options.map((option) => (
            <tr key={option.set.id} className={option.set.id === selectedId ? 'bg-tcg-surface-strong font-semibold' : undefined}>
              <th scope="row" className={`${cell} font-semibold text-tcg-heading`}>{option.set.name}</th>
              <td className={`${cell} text-right`}>{money(option.set.price)}</td>
              <td className={`${cell} text-right`}>{formatPoints(locale, option.set.points)}</td>
              <td className={`${cell} text-right`}>{option.level === null ? '–' : option.level}</td>
              <td className={`${cell} text-right`}>{money(option.investment)}</td>
              <td className={`${cell} text-right`}>{money(option.earnings)}</td>
              <td className={`${cell} text-right font-semibold text-tcg-primary`}>{money(option.finalCost)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <ul className="flex list-disc flex-col gap-1 pl-5">
        <li>{t('orders.sheet.foundersFormula', { starter: starter.name })}</li>
        <li>{t('orders.sheet.foundersMore')}</li>
      </ul>
      <SheetFooter notes={[t('orders.notes.firstStatement'), t('orders.sheet.factor', { value: money(market.pointsFactor) })]} />
    </article>
  )
}
