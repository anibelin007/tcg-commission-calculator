import { useId, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { findFounderSet, findProduct, type FounderSet, type Product } from '../../domain/orders'
import { formatAmount, formatPoints } from '../../shared/format'
import { founderImage, productImage } from './product-images'
import { searchFounderSets, searchProducts } from './product-search'
import { ProductThumb } from './ProductThumb'

type SearchOption = (FounderSet & { category?: Product['category'] }) | Pick<Product, 'id' | 'name'>

interface ProductSelectProps {
  founder?: boolean
  id?: string
  value: string
  onChange: (productId: string) => void
  /** Placeholder of an «add a product» search box (empty after each choice); omit to edit a chosen product. */
  placeholder?: string
  ariaLabel?: string
}

export const selectClass =
  'w-full min-w-0 truncate rounded border border-tcg-border bg-white px-4 py-3 text-tcg-input-text shadow-xs focus:border-tcg-primary focus:outline-2 focus:outline-tcg-primary/30'

/**
 * Product search with autocomplete (ARIA combobox): type part of the name, id or category, choose
 * with the mouse or with ↑ ↓ and Enter; Escape closes. Names are never translated.
 */
export function ProductSelect({ founder = false, id, value, onChange, placeholder, ariaLabel }: ProductSelectProps) {
  const { t, i18n } = useTranslation('calculator')
  const locale = i18n.language
  const listId = useId()
  const optionId = (index: number) => `${listId}-option-${index}`
  const selected = founder ? findFounderSet(value) : findProduct(value)
  const [query, setQuery] = useState<string | null>(null)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const listRef = useRef<HTMLUListElement>(null)
  const categoryLabel = (category: Product['category']) => t(`orders.category.${category}`)
  const text = query ?? selected?.name ?? ''
  const results = useMemo<SearchOption[]>(() => {
    if (!founder) return searchProducts(query ?? '', (category) => t(`orders.category.${category}`))
    const sets = searchFounderSets(query ?? '')
    return query?.trim() ? sets : [{ id: '', name: t('orders.founder.none') }, ...sets]
  }, [founder, query, t])

  const close = () => {
    setOpen(false)
    setQuery(null)
    setActive(0)
  }
  const choose = (product: { id: string }) => {
    onChange(product.id)
    close()
  }
  const move = (delta: number) => {
    if (!open) setOpen(true)
    if (results.length === 0) return
    const next = (active + delta + results.length) % results.length
    setActive(next)
    listRef.current?.children[next]?.scrollIntoView?.({ block: 'nearest' })
  }

  return (
    <div className="relative w-full min-w-0">
      <input
        id={id}
        type="text"
        role="combobox"
        aria-label={ariaLabel}
        aria-expanded={open}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={open && results.length > 0 ? optionId(active) : undefined}
        autoComplete="off"
        placeholder={placeholder}
        value={text}
        onChange={(event) => {
          setQuery(event.target.value)
          setActive(0)
          setOpen(true)
        }}
        onFocus={(event) => {
          event.target.select()
          setOpen(true)
        }}
        onClick={(event) => {
          if (query === null) event.currentTarget.select()
          setOpen(true)
        }}
        onBlur={close}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown') {
            event.preventDefault()
            move(1)
          } else if (event.key === 'ArrowUp') {
            event.preventDefault()
            move(-1)
          } else if (event.key === 'Enter' && open && results[active]) {
            event.preventDefault()
            choose(results[active])
          } else if (event.key === 'Escape') {
            close()
          }
        }}
        className={`${selectClass} pr-10`}
      />
      <span aria-hidden="true" className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-tcg-body">
        ⌕
      </span>
      {open && (
        <ul ref={listRef} id={listId} role="listbox" aria-label={ariaLabel} className="absolute z-20 mt-1 max-h-80 w-full overflow-y-auto rounded border border-tcg-border bg-white py-1 shadow-md">
          {results.length === 0 && <li className="px-4 py-2 text-sm italic">{t('orders.search.noResults', { query: query?.trim() ?? '' })}</li>}
          {results.map((product, index) => (
            <li
              key={product.id}
              id={optionId(index)}
              role="option"
              aria-selected={index === active}
              // Keep the focus in the input so the choice is not lost to the blur.
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => choose(product)}
              onMouseEnter={() => setActive(index)}
              className={`flex cursor-pointer items-center gap-3 px-3 py-2 ${index === active ? 'bg-tcg-surface' : ''}`}
            >
              {product.id && (
                <ProductThumb src={founder ? founderImage(product.id) : productImage(product.id)} name={product.name} className={founder ? 'h-16 w-20' : 'size-10'} />
              )}
              <span className="flex min-w-0 flex-col">
                <span className="line-clamp-2 leading-tight font-semibold text-tcg-heading">{product.name}</span>
                {'price' in product && (
                  <span className="text-xs">
                    {product.category && `${categoryLabel(product.category)} · `}
                    {formatAmount(locale, product.price, 'EUR')} · {t('orders.sheet.points', { points: formatPoints(locale, product.points) })}
                  </span>
                )}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
