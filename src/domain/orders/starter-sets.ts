/**
 * Registration options and Founder Bonus Sets in Spain (S-18: team slides «Cómo arrancar mi
 * negocio» and «Founder Bonus 30 % en el momento del alta», shared by the PO on 2026-12-14).
 * Founder Bonus Sets are only available with the Business Booster, at 30 % off; their points
 * count in the new partner's CT of the registration month (PO, 2026-12-14). D-027.
 */
export const STARTER_SETS = [
  { id: 'basic', price: 0, fastTrack: false, founderSets: false },
  { id: 'businessBooster', price: 34, fastTrack: true, founderSets: true },
] as const
export type StarterSetId = (typeof STARTER_SETS)[number]['id']

/** What each starter set includes, as listed in the team slide «Cómo arrancar mi negocio» (S-18). */
export const STARTER_SET_ITEMS = [
  'pin',
  'folderDesign',
  'folderStarterbox',
  'freshTakeOff',
  'freshChance',
  'freshMatters',
  'onlineOffice',
  'fastTrack',
  'founderSets',
  'customerVouchers',
  'dateBag',
  'webshopVoucher',
] as const
export type StarterSetItem = (typeof STARTER_SET_ITEMS)[number]

export const STARTER_SET_CONTENTS: Record<StarterSetId, readonly StarterSetItem[]> = {
  basic: ['pin', 'folderDesign', 'freshTakeOff', 'freshChance', 'freshMatters', 'onlineOffice'],
  businessBooster: ['pin', 'folderStarterbox', 'freshTakeOff', 'freshChance', 'freshMatters', 'fastTrack', 'founderSets', 'customerVouchers', 'dateBag', 'webshopVoucher'],
}

/** Items of the Business Booster that the Basic set does not list. */
export const BUSINESS_BOOSTER_EXTRAS: readonly StarterSetItem[] = STARTER_SET_CONTENTS.businessBooster.filter(
  (item) => !STARTER_SET_CONTENTS.basic.includes(item) && item !== 'folderStarterbox',
)

export interface FounderSet {
  readonly id: string
  /** Name as printed (brand names, not translated). */
  readonly name: string
  readonly price: number
  readonly points: number
}

export const FOUNDER_SETS: readonly FounderSet[] = [
  { id: 'fresh-light', name: 'Founder Bonus fresh & beautiful light', price: 269.9, points: 137.3 },
  { id: 'fresh-medium', name: 'Founder Bonus fresh & beautiful medium', price: 273.4, points: 139.2 },
  { id: 'fresh-rich', name: 'Founder Bonus fresh & beautiful rich', price: 303, points: 154.9 },
  { id: 'beauty-essentials', name: 'Founder Bonus BEAUTY ESSENTIALS', price: 271.1, points: 137.6 },
  { id: 'supplements', name: 'Founder Bonus SUPPLEMENTS', price: 251.3, points: 115.2 },
  { id: 'sport', name: 'Founder Bonus Sport', price: 228, points: 112 },
]

export function findFounderSet(id: string): FounderSet | undefined {
  return FOUNDER_SETS.find((set) => set.id === id)
}

export function findStarterSet(id: string) {
  return STARTER_SETS.find((set) => set.id === id)
}
