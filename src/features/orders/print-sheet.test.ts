import { describe, expect, it } from 'vitest'
import { MIN_ZOOM, PAGE_HEIGHT_PX, fitZoom } from './print-sheet'

describe('fitZoom: one page when the sheet is a little too tall', () => {
  it('keeps a sheet that fits', () => {
    expect(fitZoom(PAGE_HEIGHT_PX)).toBe(1)
    expect(fitZoom(500)).toBe(1)
  })

  it('shrinks a slightly taller sheet to the page, with some room', () => {
    const zoom = fitZoom(PAGE_HEIGHT_PX * 1.1)
    expect(zoom).toBeLessThan(1 / 1.1)
    expect(zoom).toBeGreaterThan(0.85)
  })

  it('does not shrink below the minimum: the sheet goes on to a second page', () => {
    expect(fitZoom(PAGE_HEIGHT_PX / (MIN_ZOOM - 0.1))).toBe(1)
  })
})
