/**
 * Contact of the partner who prepares the PDF sheet of tab 4 (D-028). Kept in `sessionStorage`
 * of the tab; the partner can opt in to remember it on this device (`localStorage`, D-023).
 */
export const SHEET_CONTACT_STORAGE_KEY = 'tcg-commission-calculator/sheet-contact/v1'

export interface SheetContact {
  readonly name: string
  readonly phone: string
  readonly email: string
}

export function initialSheetContact(): SheetContact {
  return { name: '', phone: '', email: '' }
}

export function isEmptySheetContact(contact: SheetContact): boolean {
  return contact.name.trim() === '' && contact.phone.trim() === '' && contact.email.trim() === ''
}

export function isSheetContact(value: unknown): value is SheetContact {
  if (typeof value !== 'object' || value === null) return false
  const data = value as Record<string, unknown>
  return typeof data.name === 'string' && typeof data.phone === 'string' && typeof data.email === 'string'
}
