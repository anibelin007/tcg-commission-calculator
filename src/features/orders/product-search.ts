import { FOUNDER_SETS, PRODUCTS_ES, type Product } from '../../domain/orders'

/** Lower case, without accents, so «cafe» finds «café» and «CAPS» finds «caps». */
export function normalizeSearch(text: string): string {
  return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim()
}

/**
 * Products whose name, id or category label contain every word of the query, in catalogue order.
 * An empty query returns the whole catalogue.
 */
export function searchProducts(query: string, categoryLabel: (category: Product['category']) => string, products: readonly Product[] = PRODUCTS_ES): Product[] {
  return filterOptions(query, products, (product) => `${product.name} ${product.id} ${categoryLabel(product.category)}`)
}

export function searchFounderSets(query: string) {
  return filterOptions(query, FOUNDER_SETS, (set) => `${set.name} ${set.id}`)
}

function filterOptions<T>(query: string, products: readonly T[], label: (option: T) => string): T[] {
  const words = normalizeSearch(query).split(/\s+/).filter(Boolean)
  if (words.length === 0) return [...products]
  return products.filter((product) => {
    const haystack = normalizeSearch(label(product))
    return words.every((word) => haystack.includes(word))
  })
}
