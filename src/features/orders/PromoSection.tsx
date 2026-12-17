import { useTranslation } from 'react-i18next'
import { findProduct } from '../../domain/orders'
import { formatAmount } from '../../shared/format'
import { productImage } from './product-images'
import { ProductSelect } from './ProductSelect'
import { ProductThumb } from './ProductThumb'

interface PromoSectionProps {
  enabled: boolean
  /** Product ids, one entry per unit. */
  gifts: readonly string[]
  onEnabledChange: (enabled: boolean) => void
  onGiftsChange: (gifts: string[]) => void
}

/**
 * New-partner promotion of the Business Booster (D-034): only some months, so it is opt-in. The
 * gifted products are listed with their catalogue value; they add no points.
 */
export function PromoSection({ enabled, gifts, onEnabledChange, onGiftsChange }: PromoSectionProps) {
  const { t, i18n } = useTranslation('calculator')
  const money = (value: number) => formatAmount(i18n.language, value, 'EUR')
  const products = gifts.flatMap((id) => findProduct(id) ?? [])
  const value = Math.round(products.reduce((sum, product) => sum + product.price, 0) * 100) / 100

  return (
    <div className="flex flex-col gap-2">
      <label className="flex items-start gap-3">
        <input type="checkbox" checked={enabled} onChange={(event) => onEnabledChange(event.target.checked)} className="mt-1 size-5 accent-tcg-primary" />
        <span className="flex flex-col">
          <span className="text-sm font-semibold text-tcg-heading">{t('orders.promo.toggle')}</span>
          <span className="text-sm">{t('orders.promo.help')}</span>
        </span>
      </label>
      {enabled && (
        <div className="flex flex-col gap-2 rounded border border-tcg-surface-strong bg-white p-4">
          {products.length === 0 && <p className="text-sm italic">{t('orders.promo.empty')}</p>}
          <ul className="flex flex-col gap-2">
            {products.map((product, index) => (
              <li key={`${product.id}-${index}`} className="flex items-center gap-3">
                <ProductThumb src={productImage(product.id)} name={product.name} />
                <span className="flex-1 text-sm">
                  <span className="font-semibold text-tcg-heading">{product.name}</span> · {money(product.price)}
                </span>
                <button type="button" onClick={() => onGiftsChange(gifts.filter((_, i) => i !== index))} className="text-sm font-semibold text-tcg-primary underline">
                  {t('orders.promo.remove', { name: product.name })}
                </button>
              </li>
            ))}
          </ul>
          <ProductSelect value="" onChange={(id) => id && onGiftsChange([...gifts, id])} placeholder={t('orders.promo.add')} ariaLabel={t('orders.promo.add')} />
          {products.length > 0 && <p className="text-sm font-semibold text-tcg-heading">{t('orders.promo.value', { amount: money(value) })}</p>}
        </div>
      )}
    </div>
  )
}
