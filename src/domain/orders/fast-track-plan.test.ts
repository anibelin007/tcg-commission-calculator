import { describe, expect, it } from 'vitest'
import { findMarket } from '../commission'
import { planFastTrack, requiredOwnVolume } from './fast-track-plan'

const spain = findMarket('ES')!

// Expected values derived from BR-07 (EU-ES p. 5–6) and BR-24 (EU-ES p. 17–22), see test cases FTP-01 to FTP-04.
describe('requiredOwnVolume (BR-07)', () => {
  it.each([
    ['level 1, no team', 1, [], 110],
    ['level 2 on CT alone beats 220 + TT 1,000', 2, [110, 110], 385],
    ['level 2 with a strong team: 220 + TT 1,000', 2, [825], 220],
    ['level 3 on CT alone', 3, [110, 110, 110], 825],
    ['level 4: CT 440 and TT-1 3,200 (strongest of four teams left out)', 4, [110, 110, 110, 110], 2870],
    ['level 4 with four level-3 partners', 4, [825, 825, 825, 825], 725],
    ['level 4 never below CT 440', 4, [2000, 2000, 2000], 440],
  ] as const)('%s', (_name, level, teams, expected) => {
    expect(requiredOwnVolume(spain, level, teams)).toBe(expected)
  })
})

describe('planFastTrack (PF-10)', () => {
  it('four months, level 3 then level 4, partners at 110, month 1 = the example orders (FTP-01)', () => {
    const plan = planFastTrack(spain, 4, 110, 637.2)
    expect(plan.rows.map((row) => [row.month, row.targetLevel, row.joining, row.activePartners, row.requiredCt, row.ct, row.commission.level, row.fastTrack.bonus])).toEqual([
      [1, 3, 2, 1, 825, 637.2, 2, 100],
      [2, 3, 3, 2, 825, 825, 3, 200],
      [3, 3, 4, 3, 825, 825, 3, 200],
      [4, 4, null, 4, 2870, 2870, 4, 2000],
    ])
    expect(plan.rows[0]!.missing).toBe(187.8)
    // Month 2: (825 × 39 % + 220 × 8 %) × 1.32 = 447.94 €.
    expect(plan.rows[1]!.commission.amount).toBe(447.94)
    expect(plan.total).toBe(Math.round(plan.rows.reduce((sum, row) => sum + row.commission.amount + row.fastTrack.bonus, 0) * 100) / 100)
  })

  it('month 1 already at level 3 with one partner pays 200 € (FTP-02)', () => {
    const plan = planFastTrack(spain, 4, 110, 1316.2)
    expect(plan.rows[0]).toMatchObject({ missing: 0, ct: 1316.2, fastTrack: { bonus: 200 } })
  })

  it('stronger partners lower what she needs (FTP-03)', () => {
    const plan = planFastTrack(spain, 4, 825, 637.2)
    expect(plan.rows.map((row) => row.requiredCt)).toEqual([825, 775, 330, 725])
  })

  it('lasts 2 to 4 months, the last one at level 4 (FTP-04)', () => {
    const two = planFastTrack(spain, 2, 110, 900)
    expect(two.rows.map((row) => [row.targetLevel, row.fastTrack.bonus])).toEqual([
      [3, 200],
      [4, 2000],
    ])
    expect(planFastTrack(spain, 8, 110, 900).rows).toHaveLength(4)
    expect(planFastTrack(spain, 1, 110, 900).rows).toHaveLength(2)
  })
})
