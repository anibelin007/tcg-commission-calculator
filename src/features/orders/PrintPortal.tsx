import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import type { SheetKind } from './print-sheet'

/** Renders a sheet outside the app root: hidden on screen, the only content when printing it. */
export function PrintPortal({ kind, children }: { kind: SheetKind; children: ReactNode }) {
  if (typeof document === 'undefined') return null
  return createPortal(
    <div className="print-sheet" data-sheet={kind}>
      {children}
    </div>,
    document.body,
  )
}
