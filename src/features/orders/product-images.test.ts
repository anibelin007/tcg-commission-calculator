import { describe, expect, it } from 'vitest'
import { FOUNDER_SETS, PRODUCTS_ES } from '../../domain/orders'
import { founderImage, idsMissingImage, productImage } from './product-images'

describe('product images (D-029)', () => {
  it('maps a product id to its photo', () => {
    expect(productImage('BCL')).toMatch(/BCL.*\.webp$/)
    expect(productImage('UNKNOWN')).toBeUndefined()
  })

  it('shows the single product for a set of 3', () => {
    expect(productImage('CDG3')).toBe(productImage('CDG'))
  })

  it('illustrates the fresh & beautiful Founder Bonus Sets with the skin care sets', () => {
    expect(founderImage('fresh-light')).toBe(productImage('BP1'))
    expect(founderImage('fresh-medium')).toBe(productImage('BP2-BGL'))
    expect(founderImage('fresh-rich')).toBe(productImage('BP3'))
    for (const id of ['sport', 'supplements']) expect(founderImage(id)).toContain(id + '.webp')
  })

  it('every photo belongs to a product of the points table', () => {
    const ids = new Set(PRODUCTS_ES.map((product) => product.id))
    for (const file of Object.keys(import.meta.glob('../../assets/products/*.webp'))) {
      expect(ids).toContain(file.slice(file.lastIndexOf('/') + 1, -'.webp'.length))
    }
  })

  it('lists the photos still missing, without multi-packs', () => {
    const missing = idsMissingImage(PRODUCTS_ES.map((product) => product.id))
    expect(missing).toEqual([])
    expect(missing).not.toContain('BP2-BGL')
    expect(missing).not.toContain('CDG3')
    expect(missing).not.toContain('CFM3')
    expect(missing).not.toContain('CFM')
    expect(missing).not.toContain('RB24')
    expect(missing).not.toContain('BCL')
    expect(FOUNDER_SETS.length).toBe(6)
  })
})
