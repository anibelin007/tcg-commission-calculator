import logo from '@anibelin007/tcg-ui/brand/tcg-logo-green.png'
import { useTranslation } from 'react-i18next'
import type { SheetContact } from '../../state/sheet-contact'

interface SheetHeaderProps {
  title: string
  prospectName: string
  /** Planned registration month, already formatted. */
  registration: string | null
  contact: SheetContact
  today: Date
}

/** Titles longer than this (a long company name) get a smaller font, and twice as long a smaller one, so the header keeps to two lines. */
export const LONG_TITLE = 36

/** Header of a printable sheet: logo, title, prospect, preparing partner and her contact (D-028). */
export function SheetHeader({ title, prospectName, registration, contact, today }: SheetHeaderProps) {
  const { t, i18n } = useTranslation(['calculator', 'common'])
  const reach = [contact.phone.trim(), contact.email.trim()].filter(Boolean).join(' · ')
  const heading = prospectName.trim() ? t('orders.sheet.titleFor', { name: prospectName.trim() }) : title
  return (
    <header className="flex break-inside-avoid items-start justify-between gap-6 border-b-2 border-tcg-primary pb-2">
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <p className="text-[8pt] font-semibold uppercase tracking-[0.15em] text-tcg-primary">
          {t('common:brand.name')} · {t('common:app.title')}
        </p>
        <h1 className={`${heading.length > 2 * LONG_TITLE ? 'text-[11pt]' : heading.length > LONG_TITLE ? 'text-[13pt]' : 'text-[17pt]'} leading-tight`}>{heading}</h1>
        <p>
          {prospectName.trim() && <span className="font-semibold text-tcg-heading">{title}</span>}
          {prospectName.trim() && registration && ' · '}
          {registration && t('orders.sheet.registration', { month: registration })}
        </p>
      </div>
      <div className="flex max-w-[40%] items-center gap-3 text-right text-[8pt]">
        <div className="flex min-w-0 flex-col items-end break-words">
          {contact.name.trim() && <p className="font-semibold text-tcg-heading">{t('orders.sheet.preparedBy', { name: contact.name.trim() })}</p>}
          {reach && <p>{reach}</p>}
          <p>{t('orders.sheet.date', { date: new Intl.DateTimeFormat(i18n.language, { dateStyle: 'long' }).format(today) })}</p>
        </div>
        <img src={logo} alt={t('common:brand.logoAlt')} className="h-14 w-auto shrink-0" />
      </div>
    </header>
  )
}
