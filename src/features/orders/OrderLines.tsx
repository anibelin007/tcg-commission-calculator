import { useTranslation } from 'react-i18next'
import { NumberField } from '../../components/NumberField'
import { CAPS_MOVE_ID, FOUR_STEPS_ID, PRODUCTS_ES, findProduct } from '../../domain/orders'
import { formatAmount, formatPoints } from '../../shared/format'
import { newDraftId, parseQuantity, type OrderLineDraft } from '../../state/orders-data'
import { idsWithOwnImage, productImage } from './product-images'
import { ProductSelect } from './ProductSelect'
import { ProductThumb } from './ProductThumb'

interface OrderLinesProps {
  lines: readonly OrderLineDraft[]
  invalid: readonly string[]
  onChange: (lines: OrderLineDraft[]) => void
}

const quickButton = 'rounded border border-tcg-primary px-3 py-2 text-sm font-semibold text-tcg-primary'

/** Products with a photo, offered as tiles to add with one tap (D-029). */
const PHOTO_PRODUCTS = idsWithOwnImage(PRODUCTS_ES.map((product) => product.id)).flatMap((id) => {
  const product = findProduct(id)
  return product ? [product] : []
})

/** Editable list of customer orders: product × quantity, with quick-add presets. */
export function OrderLines({ lines, invalid, onChange }: OrderLinesProps) {
  const { t, i18n } = useTranslation('calculator')
  const locale = i18n.language
  const add = (productId: string) => onChange([...lines, { id: newDraftId(), productId, quantity: '1' }])
  const set = (id: string, patch: Partial<OrderLineDraft>) => onChange(lines.map((line) => (line.id === id ? { ...line, ...patch } : line)))

  return (
    <div className="flex flex-col gap-3">
      {lines.length === 0 && <p className="text-sm italic">{t('orders.empty')}</p>}
      {lines.map((line, index) => {
        const product = findProduct(line.productId)
        const quantity = parseQuantity(line.quantity) ?? 0
        return (
          <div key={line.id} className="flex flex-col gap-3 rounded border border-tcg-surface-strong bg-white p-4">
            <div className="flex items-center gap-3">
              {product && <ProductThumb src={productImage(product.id)} name={product.name} />}
              <ProductSelect value={line.productId} onChange={(productId) => set(line.id, { productId })} ariaLabel={t('orders.productLabel', { number: index + 1 })} />
            </div>
            <div className="grid grid-cols-[minmax(0,8rem)_1fr] items-end gap-4">
              <NumberField label={t('orders.quantity')} value={line.quantity} onChange={(value) => set(line.id, { quantity: value })} error={invalid.includes(line.id) ? t('orders.invalidQuantity') : undefined} />
              {product && (
                <p className="pb-3 text-sm font-semibold text-tcg-heading">
                  {t('orders.lineTotal', { price: formatAmount(locale, product.price * quantity, 'EUR'), points: formatPoints(locale, Math.round(product.points * quantity * 100) / 100) })}
                </p>
              )}
            </div>
            <button type="button" onClick={() => onChange(lines.filter((l) => l.id !== line.id))} className="self-start text-sm font-semibold text-tcg-primary underline">
              {t('orders.removeLine', { number: index + 1 })}
            </button>
          </div>
        )
      })}
      <div className="flex flex-wrap gap-2">
        <button type="button" className={quickButton} onClick={() => add(FOUR_STEPS_ID)}>
          {t('orders.addFourSteps')}
        </button>
        <button type="button" className={quickButton} onClick={() => add(CAPS_MOVE_ID)}>
          {t('orders.addCapsMove')}
        </button>
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-sm font-semibold text-tcg-heading">{t('orders.quickAdd')}</p>
        <ul className="flex snap-x gap-2 overflow-x-auto pb-2">
          {PHOTO_PRODUCTS.map((product) => (
            <li key={product.id} className="shrink-0 snap-start">
              <button
                type="button"
                onClick={() => add(product.id)}
                aria-label={t('orders.quickAddItem', { name: product.name })}
                className="flex w-24 flex-col items-center gap-1 rounded border border-tcg-surface-strong bg-white p-2 text-center text-xs text-tcg-heading hover:border-tcg-primary focus:outline-2 focus:outline-tcg-primary/30"
              >
                <ProductThumb src={productImage(product.id)} name={product.name} className="size-16" />
                <span className="line-clamp-2 leading-tight">{product.name.replace(/^FRESH /, '')}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <ProductSelect value="" onChange={(productId) => productId && add(productId)} placeholder={t('orders.addProduct')} ariaLabel={t('orders.addProduct')} />
    </div>
  )
}
