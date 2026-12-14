import { useTranslation } from 'react-i18next'
import type { Market } from '../../domain/commission'
import { PARTNER_LEVELS, partnerPoints, type PartnerLevel } from '../../domain/orders'
import { formatPoints } from '../../shared/format'
import { newDraftId, type PartnerDraft } from '../../state/orders-data'
import { selectClass } from './ProductSelect'

interface PartnerListProps {
  partners: readonly PartnerDraft[]
  market: Market
  onChange: (partners: PartnerDraft[]) => void
}

/** Simulated active direct partners, each at a chosen level (D-027). */
export function PartnerList({ partners, market, onChange }: PartnerListProps) {
  const { t, i18n } = useTranslation('calculator')
  return (
    <div className="flex flex-col gap-3">
      {partners.map((partner, index) => (
        <div key={partner.id} className="flex flex-wrap items-center gap-3 rounded border border-tcg-surface-strong bg-white p-4">
          <span className="font-semibold text-tcg-heading">{t('orders.partners.name', { number: index + 1 })}</span>
          <select
            aria-label={t('orders.partners.level', { number: index + 1 })}
            value={partner.level}
            onChange={(event) => onChange(partners.map((p) => (p.id === partner.id ? { ...p, level: Number(event.target.value) as PartnerLevel } : p)))}
            className={selectClass}
          >
            {PARTNER_LEVELS.map((level) => (
              <option key={level} value={level}>
                {t('orders.partners.levelOption', { level, points: formatPoints(i18n.language, partnerPoints(market, level)) })}
              </option>
            ))}
          </select>
          <button type="button" onClick={() => onChange(partners.filter((p) => p.id !== partner.id))} className="text-sm font-semibold text-tcg-primary underline">
            {t('orders.partners.remove', { number: index + 1 })}
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() => onChange([...partners, { id: newDraftId(), level: 1 }])}
        className="self-start rounded border border-tcg-primary px-3 py-2 text-sm font-semibold text-tcg-primary"
      >
        {t('orders.partners.add')}
      </button>
    </div>
  )
}
