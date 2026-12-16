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
  it('one new partner a month up to month 4 (FTP-01)', () => {
    const plan = planFastTrack(spain, 4, [110, 110, 110, 110])
    expect(plan.rows.map((row) => [row.month, row.teamVolumes.length, row.joining, row.requiredCt, row.commission.level, row.fastTrack.bonus])).toEqual([
      [1, 1, 2, 110, 1, 0],
      [2, 2, 3, 385, 2, 100],
      [3, 3, 4, 825, 3, 200],
      [4, 4, null, 2870, 4, 2000],
    ])
    expect(plan.totalBonus).toBe(2300)
  })

  it('stronger partners lower what she needs (FTP-02)', () => {
    const plan = planFastTrack(spain, 4, [825, 825, 825, 825])
    expect(plan.rows.map((row) => row.requiredCt)).toEqual([110, 220, 330, 725])
    expect(plan.rows[3]!.fastTrack.bonus).toBe(2000)
  })

  it('only uses the partners of the target months and clamps the target (FTP-03)', () => {
    expect(planFastTrack(spain, 2, [110, 110, 110]).rows.at(-1)!.teamVolumes).toHaveLength(2)
    expect(planFastTrack(spain, 12, []).rows).toHaveLength(8)
  })

  it('month 8 asks for level 8 and pays 10,000 € (FTP-04)', () => {
    const plan = planFastTrack(spain, 8, Array(8).fill(5000))
    const last = plan.rows.at(-1)!
    expect(last.requirement).toEqual({ level: 8, partners: 6 })
    // TT-3 20,000: 5 × 5,000 = 25,000 from the weaker teams, so the CT minimum 660 decides.
    expect(last.requiredCt).toBe(660)
    expect(last.fastTrack.bonus).toBe(10000)
  })
})
