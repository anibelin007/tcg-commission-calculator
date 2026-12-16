import { describe, expect, it } from 'vitest'
import { initialOrdersData, isEmptyOrdersData, isOrdersData, parseOrdersData, parsePlanPoints, parseQuantity } from './orders-data'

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
    const data = { ...initialOrdersData(), planTarget: 4, planPartners: ['110', '3000'] }
    expect(isOrdersData(data)).toBe(true)
    expect(isEmptyOrdersData(data)).toBe(false)
    expect(isOrdersData({ ...initialOrdersData(), planTarget: 9 })).toBe(false)
    expect(isOrdersData({ ...initialOrdersData(), planPartners: [110] })).toBe(false)
  })

  it.each([
    ['', 0],
    ['825', 825],
    ['1500,5', 1500.5],
    ['-1', null],
    ['x', null],
  ])('plan points %j → %s', (raw, expected) => {
    expect(parsePlanPoints(raw)).toBe(expected)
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
