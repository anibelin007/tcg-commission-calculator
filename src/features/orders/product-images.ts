/**
 * Product photos for tab 4 and its PDF sheets (D-029). One file per product of the points table,
 * named after its id (`src/assets/products/<id>.webp`), cut out and reduced from the photos the PO
 * shared on 2026-12-14. Products without a photo get a text tile.
 */
const FILES = import.meta.glob<string>('../../assets/products/*.webp', { eager: true, query: '?url', import: 'default' })
const FOUNDER_FILES = import.meta.glob<string>('../../assets/founder/*.webp', { eager: true, query: '?url', import: 'default' })

const BY_ID = new Map(Object.entries(FILES).map(([path, url]) => [path.slice(path.lastIndexOf('/') + 1, -'.webp'.length), url]))

/** Multi-packs of one product (sets of 3, drink sets) show the photo of the single product. */
const MULTIPACKS: Readonly<Record<string, string>> = {
  WP3: 'WP1',
  WPA3: 'WPA',
  WPB3: 'WPB',
  WPC3: 'WPC',
  RB24: 'RB12',
  RD24: 'RD12',
  RE24: 'RE12',
  'RE24-LE-PS': 'RE12-LE-PS',
  RF24: 'RF12',
  RI24: 'RI12',
}

function resolve(id: string): string {
  if (MULTIPACKS[id]) return MULTIPACKS[id]
  // CAPS, BEYOND, SPORT and COMPLETE «Set of 3»: CDG3 → CDG, OME-SG3 → OME-SG, D-EAT3 → D-EAT.
  if (/^(C[A-Z]{2}|OME-SG|S[A-Z]{2}|D-EAT)3$/.test(id)) return id.slice(0, -1)
  return id
}

export function productImage(id: string): string | undefined {
  return BY_ID.get(resolve(id))
}

export function founderImage(founderSetId: string): string | undefined {
  return FOUNDER_FILES[`../../assets/founder/${founderSetId}.webp`]
}

/** Ids with their own photo (not through an alias), in the given order. */
export function idsWithOwnImage(ids: readonly string[]): string[] {
  return ids.filter((id) => BY_ID.has(id))
}

/** Ids that need a photo of their own and have none yet: the list to ask for. */
export function idsMissingImage(ids: readonly string[]): string[] {
  return ids.filter((id) => resolve(id) === id && !BY_ID.has(id))
}
