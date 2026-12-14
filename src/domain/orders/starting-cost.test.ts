import { describe, expect, it } from 'vitest'
import { findMarket } from '../commission'
import { FOUNDER_SETS, findFounderSet } from './starter-sets'
import { founderOption, startingCost } from './starting-cost'

const spain = findMarket('ES')!
const medium = findFounderSet('fresh-medium')!

describe('startingCost (D-028)', () => {
  it('O-05: Business Booster + Founder medium, O-01 earnings 243.92 + 100 → the commission exceeds the investment', () => {
    expect(startingCost(34, medium, 343.92)).toEqual({ investment: 307.4, earnings: 343.92, finalCost: -36.52 })
  })

  it('without a Founder Bonus Set the investment is the starter set', () => {
    expect(startingCost(34, null, 0)).toEqual({ investment: 34, earnings: 0, finalCost: 34 })
  })
})

describe('founderOption (O-06, D-028)', () => {
  it('Founder medium alone: 139.2 points → level 1, 139.2 × 19 % × 1.32 = 34.91 €, no Fast Track', () => {
    expect(founderOption(medium, 34, spain)).toMatchObject({ level: 1, commission: 34.91, fastTrack: 0, investment: 307.4, earnings: 34.91, finalCost: 272.49 })
  })

  it('every set reaches level 1 and no Fast Track on its own', () => {
    for (const set of FOUNDER_SETS) {
      const option = founderOption(set, 34, spain)
      expect(option.level).toBe(1)
      expect(option.fastTrack).toBe(0)
      expect(option.finalCost).toBeCloseTo(set.price + 34 - option.commission, 2)
    }
  })
})
