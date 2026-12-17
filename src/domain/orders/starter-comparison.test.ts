import { describe, expect, it } from 'vitest'
import { findMarket } from '../commission'
import { FOUR_STEPS_ID } from './catalog-es'
import { compareStarterSets } from './starter-comparison'
import { BUSINESS_BOOSTER_EXTRAS, STARTER_SET_CONTENTS, findFounderSet } from './starter-sets'

const spain = findMarket('ES')!
const medium = findFounderSet('fresh-medium')!
// «Los 4 pasos»: 75.7 points each (catalog-es); EU factor 1.32; CT rates 19 % / 29 % (BR-10).
const fourSteps = (quantity: number) => [{ productId: FOUR_STEPS_ID, quantity }]

describe('compareStarterSets (D-033)', () => {
  it('SC-01: same orders; only the Business Booster adds the Founder Bonus Set and the Fast Track', () => {
    const { basic, businessBooster } = compareStarterSets(fourSteps(4), medium, [], spain)
    // Basic: CT 302.8 → level 1 → 302.8 × 19 % × 1.32.
    expect(basic).toMatchObject({ founderSet: null, investment: 0, ct: 302.8, level: 1, commission: 75.94, fastTrack: 0, total: 75.94 })
    // Business Booster: CT 302.8 + 139.2 = 442 → level 2 (CT ≥ 385) → 442 × 29 % × 1.32; Fast Track month 1 = 100 € (BR-24).
    expect(businessBooster).toMatchObject({ investment: 307.4, ct: 442, level: 2, commission: 169.2, fastTrack: 100, total: 269.2 })
  })

  it('SC-02: below level 2 the Business Booster adds no bonus in month 1', () => {
    const { basic, businessBooster } = compareStarterSets(fourSteps(2), null, [1], spain)
    // CT 151.4 → level 1; partner at 110 points: 110 × 8 % × 1.32 = 11.62 more.
    expect(basic.total).toBe(49.59)
    expect(businessBooster).toMatchObject({ investment: 34, fastTrack: 0, total: 49.59 })
  })

  it('lists the slide contents and the Business Booster extras (S-18)', () => {
    expect(STARTER_SET_CONTENTS.basic).toHaveLength(6)
    expect(STARTER_SET_CONTENTS.businessBooster).toHaveLength(10)
    expect(BUSINESS_BOOSTER_EXTRAS).toEqual(['fastTrack', 'founderSets', 'customerVouchers', 'dateBag', 'webshopVoucher'])
  })
})
