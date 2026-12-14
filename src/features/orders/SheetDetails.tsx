import { useId } from 'react'
import { useTranslation } from 'react-i18next'
import { TextField } from '../../components/TextField'
import type { SheetContact } from '../../state/sheet-contact'

interface SheetDetailsProps {
  prospectName: string
  onProspectNameChange: (name: string) => void
  contact: SheetContact
  onContactChange: (contact: SheetContact) => void
  remember: boolean
  onRememberChange: (on: boolean) => void
  /** Null when there is nothing to print yet. */
  onPrintSimulation: (() => void) | null
  onPrintFounders: (() => void) | null
}

const buttonClass = 'rounded bg-tcg-primary px-4 py-3 font-semibold text-white hover:bg-tcg-primary-dark disabled:opacity-50'
const secondaryClass = 'rounded border border-tcg-primary bg-white px-4 py-3 font-semibold text-tcg-primary hover:bg-tcg-surface'

/** Names and contact for the PDF sheets, and the buttons that open the print dialog (D-028). */
export function SheetDetails(props: SheetDetailsProps) {
  const { t } = useTranslation('calculator')
  const { contact, onContactChange } = props
  const titleId = useId()
  return (
    <section aria-labelledby={titleId} className="flex min-w-0 flex-col gap-3 rounded border border-tcg-surface-strong bg-white p-4 sm:p-6">
      <h2 id={titleId} className="text-xl font-semibold">
        {t('orders.sheet.legend')}
      </h2>
      <p className="text-sm">{t('orders.sheet.help')}</p>
      <TextField label={t('orders.sheet.prospectName')} value={props.prospectName} onChange={props.onProspectNameChange} />
      <div className="grid gap-3 sm:grid-cols-3">
        <TextField label={t('orders.sheet.partnerName')} value={contact.name} autoComplete="name" onChange={(name) => onContactChange({ ...contact, name })} />
        <TextField label={t('orders.sheet.phone')} type="tel" value={contact.phone} autoComplete="tel" onChange={(phone) => onContactChange({ ...contact, phone })} />
        <TextField label={t('orders.sheet.email')} type="email" value={contact.email} autoComplete="email" onChange={(email) => onContactChange({ ...contact, email })} />
      </div>
      <label className="flex items-start gap-3">
        <input type="checkbox" checked={props.remember} onChange={(event) => props.onRememberChange(event.target.checked)} className="mt-1 size-5 accent-tcg-primary" />
        <span className="flex flex-col gap-1">
          <span className="font-semibold text-tcg-heading">{t('orders.sheet.remember')}</span>
          <span className="text-sm">{t('orders.sheet.rememberHelp')}</span>
        </span>
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <button type="button" className={buttonClass} disabled={!props.onPrintSimulation} onClick={() => props.onPrintSimulation?.()}>
          {t('orders.sheet.printSimulation')}
        </button>
        {props.onPrintFounders && (
          <button type="button" className={secondaryClass} onClick={() => props.onPrintFounders?.()}>
            {t('orders.sheet.printFounders')}
          </button>
        )}
      </div>
      {!props.onPrintSimulation && <p className="text-sm">{t('orders.sheet.needsInput')}</p>}
    </section>
  )
}
