import { useTranslation } from 'react-i18next'
import { POINTS_TABLE_DATE } from '../../domain/orders'

/** Footer of a printable sheet: notes plus the estimate and unofficial-tool disclaimers (BR-21). */
export function SheetFooter({ notes }: { notes: readonly string[] }) {
  const { t, i18n } = useTranslation(['calculator', 'common'])
  const tableDate = new Intl.DateTimeFormat(i18n.language, { dateStyle: 'short', timeZone: 'UTC' }).format(new Date(POINTS_TABLE_DATE))
  return (
    <footer className="mt-auto flex flex-col gap-1 border-t-2 border-tcg-primary pt-2 text-[8pt]">
      {notes.map((note) => (
        <p key={note}>{note}</p>
      ))}
      <p>{t('orders.sheet.pointsTable', { date: tableDate })}</p>
      <p className="font-semibold text-tcg-heading">{t('orders.notes.estimate')}</p>
      <p>{t('common:app.unofficial')}</p>
    </footer>
  )
}
