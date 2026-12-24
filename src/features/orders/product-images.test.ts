import { describe, expect, it } from 'vitest'
import { FOUNDER_SETS, PRODUCTS_ES } from '../../domain/orders'
import { founderImage, idsMissingImage, idsWithOwnImage, productImage } from './product-images'

describe('product images (D-029)', () => {
  it('maps a SKU to the photo of its product', () => {
    expect(productImage('BCL')).toMatch(/prd-fresh-cream-medium.*\.webp$/)
    expect(productImage('UNKNOWN')).toBeUndefined()
  })

  it('shows the single product for a set of 3', () => {
    expect(productImage('CDG3')).toBe(productImage('CDG'))
  })

  it('uses a dedicated image for each Founder Bonus Set', () => {
    for (const { id } of FOUNDER_SETS) {
      expect(founderImage(id)).toContain('/founder/' + id + '.webp')
    }
    expect(founderImage('unknown')).toBeUndefined()
  })

  it('every photo belongs to a product of the catalogue', () => {
    const ids = new Set(PRODUCTS_ES.map((product) => product.productId))
    for (const file of Object.keys(import.meta.glob('../../assets/products/*.webp'))) {
      expect(ids).toContain(file.slice(file.lastIndexOf('/') + 1, -'.webp'.length))
    }
  })

  it('has a photo for every product of the catalogue', () => {
    expect(idsMissingImage(PRODUCTS_ES.map((product) => product.id))).toEqual([])
  })

  it('offers one photo tile per product', () => {
    const tiles = idsWithOwnImage(PRODUCTS_ES.map((product) => product.id))
    expect(tiles).toContain('CDG')
    expect(tiles).not.toContain('CDG3')
    expect(new Set(tiles.map((id) => productImage(id))).size).toBe(tiles.length)
  })
})
