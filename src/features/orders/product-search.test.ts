import { describe, expect, it } from 'vitest'
import { PRODUCTS_ES } from '../../domain/orders'
import { normalizeSearch, searchFounderSets, searchProducts } from './product-search'

const label = (category: string) => ({ caps: 'Cápsulas', drinks: 'Bebidas' })[category] ?? category

describe('searchProducts', () => {
  it('ignores case and accents', () => {
    expect(normalizeSearch('  Cápsulas ')).toBe('capsulas')
  })

  it('returns the whole catalogue for an empty query', () => {
    expect(searchProducts('', label)).toHaveLength(PRODUCTS_ES.length)
  })

  it('needs every word, in any order, in the name, id or category', () => {
    const results = searchProducts('serum eye', label)
    expect(results.length).toBeGreaterThan(0)
    expect(results.every((product) => /eye/i.test(product.name) && /serum/i.test(product.name))).toBe(true)
    expect(searchProducts('BAS', label).map((product) => product.id)).toContain('BAS')
    expect(searchProducts('capsulas', label).every((product) => product.category === 'caps')).toBe(true)
  })

  it('finds nothing for an unknown word', () => {
    expect(searchProducts('zzzz', label)).toEqual([])
  })
})

describe('searchFounderSets', () => {
  it('only searches the six Founder Bonus sets by name or id', () => {
    expect(searchFounderSets('')).toHaveLength(6)
    expect(searchFounderSets('MEDIUM fresh').map((set) => set.id)).toEqual(['fresh-medium'])
    expect(searchFounderSets('beauty-ess').map((set) => set.id)).toEqual(['beauty-essentials'])
    expect(searchFounderSets('cleanser')).toEqual([])
  })
})
