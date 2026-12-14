/** Printable A4 sheets of tab 4 (D-028). The browser's print dialog saves them as PDF. */
export const SHEET_KINDS = ['simulation', 'founders'] as const
export type SheetKind = (typeof SHEET_KINDS)[number]

/**
 * Prints only the sheet `kind` (see the print rules in `index.css`). The document title is the
 * suggested PDF file name while the dialog is open.
 */
export function printSheet(kind: SheetKind, title: string): void {
  const body = document.body
  const previousTitle = document.title
  body.dataset.print = kind
  document.title = title
  const done = () => {
    delete body.dataset.print
    document.title = previousTitle
    window.removeEventListener('afterprint', done)
  }
  window.addEventListener('afterprint', done)
  window.print()
}
