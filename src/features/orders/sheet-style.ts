/**
 * Shared look of the printable sheets (D-038), taken from the team's own documents (guide «Los 3
 * círculos», S-22): sentence-case section titles, tables with a dark green header, horizontal rules
 * and zebra rows, rounded filled callouts and round step numbers. Same `tcg-*` tokens as the app.
 */
export const sectionTitle = 'mb-1.5 text-[12pt] font-semibold text-tcg-heading'
/** Small title inside a callout. */
export const calloutTitle = 'text-[10pt] font-semibold text-tcg-heading'

/** Rounded table; zebra rows have zero specificity so highlighted rows and cells win. */
export const table =
  'w-full border-separate border-spacing-0 overflow-hidden rounded-lg border border-tcg-border tabular-nums [:where(&_tbody_tr:nth-child(even))]:bg-tcg-page'
const headBase = 'px-2 py-1 text-center text-[8pt] font-semibold'
export const head = `${headBase} bg-tcg-primary text-white`
/** Header cell of the highlighted (chosen) column or month. */
export const headHighlight = `${headBase} bg-tcg-accent text-tcg-heading`
export const cell = 'border-t border-tcg-border px-2 py-1'
export const rowHead = `${cell} text-left font-semibold text-tcg-heading`

export const calloutGreen = 'rounded-lg bg-tcg-surface-strong px-4 py-2'
export const calloutSoft = 'rounded-lg bg-tcg-surface px-4 py-2'
export const calloutCream = 'rounded-lg bg-tcg-accent/20 px-4 py-2'
/** Round step number, as in the team guides. */
export const stepBadge = 'inline-flex size-[1.4em] shrink-0 items-center justify-center rounded-full bg-tcg-surface-strong text-[8pt] font-semibold text-tcg-primary'
