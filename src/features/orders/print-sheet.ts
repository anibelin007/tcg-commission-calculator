/** Printable A4 sheets of tab 4 (D-028). The browser's print dialog saves them as PDF. */
export const SHEET_KINDS = ['simulation', 'founders'] as const
export type SheetKind = (typeof SHEET_KINDS)[number]

/** Printable area of the A4 page with the 12 mm margins of `index.css`, in CSS pixels. */
const MM = 96 / 25.4
export const PAGE_WIDTH_PX = (210 - 24) * MM
export const PAGE_HEIGHT_PX = (297 - 24) * MM
/** Below this, shrinking would make the sheet hard to read: it goes on to a second page instead. */
export const MIN_ZOOM = 0.75
/** Room for the small differences between the screen measurement and the printed layout. */
const SAFETY = 0.97

/**
 * Zoom that makes a sheet of `contentHeight` fit on one page (1 when it already fits, or when it
 * would have to shrink below MIN_ZOOM; then sections break between pages, never inside them).
 */
export function fitZoom(contentHeight: number, pageHeight = PAGE_HEIGHT_PX): number {
  if (contentHeight <= pageHeight) return 1
  const zoom = (pageHeight / contentHeight) * SAFETY
  return zoom >= MIN_ZOOM ? Math.floor(zoom * 1000) / 1000 : 1
}

/**
 * Prints only the sheet `kind` (see the print rules in `index.css`). A sheet a little taller than
 * the page is shrunk to fit on one. The document title is the suggested PDF file name while the
 * dialog is open.
 */
export function printSheet(kind: SheetKind, title: string): void {
  const body = document.body
  const previousTitle = document.title
  const sheet = document.querySelector<HTMLElement>(`.print-sheet[data-sheet='${kind}']`)
  if (sheet) {
    sheet.style.zoom = ''
    sheet.classList.add('print-sheet-measuring')
    const zoom = fitZoom(sheet.scrollHeight)
    sheet.classList.remove('print-sheet-measuring')
    if (zoom < 1) sheet.style.zoom = String(zoom)
  }
  body.dataset.print = kind
  document.title = title
  const done = () => {
    delete body.dataset.print
    document.title = previousTitle
    if (sheet) sheet.style.zoom = ''
    window.removeEventListener('afterprint', done)
  }
  window.addEventListener('afterprint', done)
  window.print()
}
