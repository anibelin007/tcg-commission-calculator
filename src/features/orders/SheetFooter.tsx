import { useTranslation } from 'react-i18next'
import { POINTS_TABLE_DATE } from '../../domain/orders'

interface SheetFooterProps {
  /** Value of one point, already formatted. */
  factor: string
  /** Title of the sheet and prospect, to name the document as in the header. */
  title: string
  prospectName: string
  /** Page of the sheet within its PDF. */
  page: number
}

/**
 * Footer of a printable sheet (D-038): brand and document on the left and the page on the right, as
 * in the team's guides, then the source of prices and the estimate disclaimer (BR-21, D-029).
 */
export function SheetFooter({ factor, title, prospectName, page }: SheetFooterProps) {
  const { t, i18n } = useTranslation(['calculator', 'common'])
  const date = new Intl.DateTimeFormat(i18n.language, { dateStyle: 'short', timeZone: 'UTC' }).format(new Date(POINTS_TABLE_DATE))
  const label = prospectName.trim() ? t('orders.sheet.titleFor', { name: prospectName.trim() }) : title
  return (
    <footer className="mt-auto flex flex-col gap-0.5 border-t border-tcg-border pt-2 text-[7.5pt]">
      <p className="flex justify-between gap-4">
        <span>
          {t('common:brand.name')} · {label} · {t('orders.sheet.source', { date, value: factor })}
        </span>
        <span className="shrink-0">{t('orders.sheet.page', { page })}</span>
      </p>
      <p>{t('orders.sheet.disclaimer')}</p>
    </footer>
  )
}
