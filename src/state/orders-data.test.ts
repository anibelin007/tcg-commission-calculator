import { describe, expect, it } from 'vitest'
import { initialOrdersData, isEmptyOrdersData, isOrdersData, parseOrdersData, parseQuantity } from './orders-data'

describe('orders data (D-027)', () => {
  it('starts empty and valid', () => {
    const data = initialOrdersData()
    expect(isOrdersData(data)).toBe(true)
    expect(isEmptyOrdersData(data)).toBe(true)
  })

  it('keeps the optional prospect name of the PDF sheet (D-028)', () => {
    const data = { ...initialOrdersData(), prospectName: 'Ejemplo S.L.' }
    expect(isOrdersData(data)).toBe(true)
    expect(isEmptyOrdersData(data)).toBe(false)
    expect(isOrdersData({ ...initialOrdersData(), prospectName: 3 })).toBe(false)
  })

  it('keeps the optional Fast Track plan (PF-10)', () => {
    const data = { ...initialOrdersData(), planMonths: 4, planPartnerLevel: 2 as const }
    expect(isOrdersData(data)).toBe(true)
    expect(isEmptyOrdersData(data)).toBe(false)
    expect(isOrdersData({ ...initialOrdersData(), planMonths: 5 })).toBe(false)
    expect(isOrdersData({ ...initialOrdersData(), planPartnerLevel: 4 })).toBe(false)
  })

  it('keeps the optional new-partner promotion (D-034)', () => {
    const data = { ...initialOrdersData(), promo: true, promoGifts: ['BAS', 'BAS'] }
    expect(isOrdersData(data)).toBe(true)
    expect(isEmptyOrdersData(data)).toBe(false)
    expect(isOrdersData({ ...initialOrdersData(), promo: 'yes' })).toBe(false)
    expect(isOrdersData({ ...initialOrdersData(), promoGifts: [3] })).toBe(false)
  })

  it.each([
    ['', 0],
    ['5', 5],
    [' 3 ', 3],
    ['2.5', null],
    ['-1', null],
    ['x', null],
  ])('quantity %j → %s', (raw, expected) => {
    expect(parseQuantity(raw)).toBe(expected)
  })

  it('parses lines, flags bad quantities and drops unknown products', () => {
    const parsed = parseOrdersData({
      ...initialOrdersData(),
      orders: [
        { id: 'a', productId: 'CAV', quantity: '5' },
        { id: 'b', productId: 'CAV', quantity: '1.5' },
        { id: 'c', productId: 'gone', quantity: '2' },
      ],
      partners: [{ id: 'p', level: 2 }],
    })
    expect(parsed.orders).toEqual([
      { productId: 'CAV', quantity: 5 },
      { productId: 'CAV', quantity: 0 },
    ])
    expect(parsed.invalid).toEqual(['b'])
    expect(parsed.partners).toEqual([2])
  })

  it('rejects stored data with an unknown partner level', () => {
    expect(isOrdersData({ ...initialOrdersData(), partners: [{ id: 'p', level: 7 }] })).toBe(false)
  })
})
