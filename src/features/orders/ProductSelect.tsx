import { useTranslation } from 'react-i18next'
import { PRODUCT_CATEGORIES, PRODUCTS_ES } from '../../domain/orders'
import { formatAmount, formatPoints } from '../../shared/format'

interface ProductSelectProps {
  id?: string
  value: string
  onChange: (productId: string) => void
  /** Text of the empty option; omit for a select that always has a product. */
  placeholder?: string
  ariaLabel?: string
}

export const selectClass =
  'w-full min-w-0 truncate rounded border border-tcg-border bg-white px-4 py-3 text-tcg-input-text shadow-xs focus:border-tcg-primary focus:outline-2 focus:outline-tcg-primary/30'

/** Every product of the points table, grouped by category (names are never translated). */
export function ProductSelect({ id, value, onChange, placeholder, ariaLabel }: ProductSelectProps) {
  const { t, i18n } = useTranslation('calculator')
  return (
    <select id={id} aria-label={ariaLabel} value={value} onChange={(event) => onChange(event.target.value)} className={selectClass}>
      {placeholder !== undefined && <option value="">{placeholder}</option>}
      {PRODUCT_CATEGORIES.map((category) => (
        <optgroup key={category} label={t(`orders.category.${category}`)}>
          {PRODUCTS_ES.filter((product) => product.category === category).map((product) => (
            <option key={product.id} value={product.id}>
              {t('orders.productOption', { name: product.name, price: formatAmount(i18n.language, product.price, 'EUR'), points: formatPoints(i18n.language, product.points) })}
            </option>
          ))}
        </optgroup>
      ))}
    </select>
  )
}
