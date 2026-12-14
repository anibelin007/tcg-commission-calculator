import { useTranslation } from 'react-i18next'
import { POINTS_TABLE_DATE } from '../../domain/orders'

/** Short footer of a printable sheet: source of prices and the estimate disclaimer (BR-21, D-029). */
export function SheetFooter({ factor }: { factor: string }) {
  const { t, i18n } = useTranslation('calculator')
  const date = new Intl.DateTimeFormat(i18n.language, { dateStyle: 'short', timeZone: 'UTC' }).format(new Date(POINTS_TABLE_DATE))
  return (
    <footer className="mt-auto flex flex-col gap-0.5 border-t border-tcg-border pt-2 text-[7.5pt]">
      <p>{t('orders.sheet.source', { date, value: factor })}</p>
      <p>{t('orders.sheet.disclaimer')}</p>
    </footer>
  )
}
