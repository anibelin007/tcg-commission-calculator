import { useId, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { findMarket } from '../../domain/commission'
import { compareStarterSets, FAST_TRACK_MONTHS, FOUR_STEPS_ID, findProduct, planFastTrack, PLAN_LEVEL, POINTS_TABLE_DATE, STARTER_SETS, fastTrackMonth, findFounderSet, findStarterSet, simulateOrders } from '../../domain/orders'
import { formatAmount, formatPoints } from '../../shared/format'
import { addMonths, dayLabel, formatYearMonth, monthLabel, nextMonths, parseYearMonth, shortMonthLabel, yearMonthOf } from '../../shared/year-month'
import { ORDERS_STORAGE_KEY, ORDER_MODES, initialOrdersData, isEmptyOrdersData, isOrdersData, parseOrdersData, type OrdersData } from '../../state/orders-data'
import { FastTrackPlanSection } from './FastTrackPlanSection'
import { useSessionState } from '../../state/use-session-state'
import { PromoSection } from './PromoSection'
import { ProspectSheets } from './ProspectSheets'
import { OrderLines } from './OrderLines'
import { OrdersResult } from './OrdersResult'
import { PartnerList } from './PartnerList'
import { founderImage } from './product-images'
import { ProductSelect, selectClass } from './ProductSelect'
import { ProductThumb } from './ProductThumb'

const legendClass = 'mb-2 text-xl font-semibold text-tcg-heading'
const radioClass = 'rounded border border-tcg-primary px-3 py-2 text-sm font-semibold text-tcg-primary aria-checked:bg-tcg-primary aria-checked:text-white'

/** Only the Spanish points table exists so far (Q-15): the simulation uses Spain (D-027). */
const SPAIN = findMarket('ES')!

/**
 * Tab 4 «Simular con pedidos» (D-027, PF-06): estimate a commission from example customer orders.
 * Two modes sharing orders and partners: a prospective partner's first statement (registration
 * option, Founder Bonus Set, Fast Track, with/without comparison) or any month.
 */
export function OrdersPage() {
  const { t, i18n } = useTranslation('calculator')
  const locale = i18n.language
  const founderId = useId()
  const monthId = useId()
  const [data, setData, reset] = useSessionState<OrdersData>(ORDERS_STORAGE_KEY, initialOrdersData, isOrdersData, isEmptyOrdersData)
  const update = (patch: Partial<OrdersData>) => setData((current) => ({ ...current, ...patch }))
  const [today] = useState(() => new Date())
  const thisMonth = yearMonthOf(today)
  const registration = parseYearMonth(data.registrationMonth) ?? thisMonth
  const monthOptions = nextMonths(thisMonth, 13)
  if (!monthOptions.some((m) => formatYearMonth(m) === formatYearMonth(registration))) monthOptions.unshift(registration)

  const prospect = data.mode === 'prospect'
  const starter = findStarterSet(data.modality) ?? STARTER_SETS[0]
  const founderSet = (prospect && starter.founderSets && findFounderSet(data.founderSetId)) || null
  const parsed = useMemo(() => parseOrdersData(data), [data])
  const withFastTrack = prospect && starter.fastTrack
  // With the Fast Track plan (D-030) the active partner of the first month is the plan's partner 1.
  const planMonths = withFastTrack ? (data.planMonths ?? 0) : 0
  const planPartnerLevel = data.planPartnerLevel ?? PLAN_LEVEL
  const partners = useMemo(() => (planMonths > 0 ? [planPartnerLevel] : parsed.partners), [planMonths, planPartnerLevel, parsed])
  const simulation = useMemo(() => simulateOrders({ orders: parsed.orders, founderSet, partners }, SPAIN), [parsed, founderSet, partners])
  const fastTrack = withFastTrack ? fastTrackMonth(1, simulation.result.level, partners.length) : null
  const withoutFounder = useMemo(() => {
    if (!founderSet) return null
    const without = simulateOrders({ orders: parsed.orders, partners }, SPAIN)
    return { simulation: without, fastTrack: withFastTrack ? fastTrackMonth(1, without.result.level, partners.length) : null }
  }, [founderSet, parsed, partners, withFastTrack])
  const plan = useMemo(
    () => (planMonths > 0 ? planFastTrack(SPAIN, planMonths, simulation.partnerPoints[0] ?? 0, simulation.ct) : null),
    [planMonths, simulation],
  )
  const comparison = useMemo(() => (prospect ? compareStarterSets(parsed.orders, founderSet, partners, SPAIN) : null), [prospect, parsed, founderSet, partners])
  // New-partner promotion (D-034): Business Booster only, no points.
  const promoGifts = useMemo(() => (starter.id === 'businessBooster' && data.promo ? (data.promoGifts ?? []).flatMap((id) => findProduct(id) ?? []) : []), [starter.id, data.promo, data.promoGifts])
  // Euros per point of the example orders; without orders, those of «los 4 pasos».
  const fourSteps = findProduct(FOUR_STEPS_ID)!
  const euroPerPoint = simulation.customerPoints > 0 ? simulation.customerRevenue / simulation.customerPoints : fourSteps.price / fourSteps.points
  const fastTrackMonths = nextMonths(addMonths(registration, 1), FAST_TRACK_MONTHS).map((month) => shortMonthLabel(locale, month))
  const dates = prospect ? { statement: monthLabel(locale, addMonths(registration, 1)), payDate: dayLabel(locale, addMonths(registration, 2), 14) } : null
  const hasInput = parsed.orders.some((line) => line.quantity > 0) || partners.length > 0 || founderSet !== null
  const money = (value: number) => formatAmount(locale, value, 'EUR')

  return (
    <div className="flex flex-col gap-6">
      <p>{t('orders.intro', { date: new Intl.DateTimeFormat(locale, { dateStyle: 'short', timeZone: 'UTC' }).format(new Date(POINTS_TABLE_DATE)) })}</p>

      <div role="radiogroup" aria-label={t('orders.mode.label')} className="grid grid-cols-2 gap-2">
        {ORDER_MODES.map((mode) => (
          <button key={mode} type="button" role="radio" aria-checked={data.mode === mode} onClick={() => update({ mode })} className={radioClass}>
            {t(`orders.mode.${mode}`)}
          </button>
        ))}
      </div>

      {prospect && (
        <>
          <fieldset className="flex min-w-0 flex-col gap-3">
            <legend className={legendClass}>{t('orders.modality.legend')}</legend>
            <div role="radiogroup" aria-label={t('orders.modality.legend')} className="grid gap-2 sm:grid-cols-2">
              {STARTER_SETS.map((set) => (
                <button key={set.id} type="button" role="radio" aria-checked={data.modality === set.id} onClick={() => update({ modality: set.id })} className={`${radioClass} flex flex-col gap-1 text-left`}>
                  <span>
                    {t(`orders.modality.${set.id}`)} · {money(set.price)}
                  </span>
                  <span className="text-xs font-normal">{t(`orders.modality.${set.id}Help`)}</span>
                </button>
              ))}
            </div>
          </fieldset>

          {starter.founderSets && (
            <div className="flex flex-col gap-1">
              <label htmlFor={founderId} className="text-sm font-semibold text-tcg-heading">
                {t('orders.founder.label')}
              </label>
              <ProductSelect
                founder
                id={founderId}
                ariaLabel={t('orders.founder.label')}
                placeholder={t('orders.founder.none')}
                value={data.founderSetId}
                onChange={(founderSetId) => update({ founderSetId })}
              />
              {founderSet && (
                <div className="flex items-center gap-3">
                  <ProductThumb src={founderImage(founderSet.id)} name={founderSet.name} className="h-16 w-24" />
                  <span className="text-sm">
                    {t('orders.productOption', { name: founderSet.name, price: money(founderSet.price), points: formatPoints(locale, founderSet.points) })}
                  </span>
                </div>
              )}
              <p className="text-sm">{t('orders.founder.help')}</p>
            </div>
          )}

          {starter.id === 'businessBooster' && (
            <PromoSection
              enabled={data.promo === true}
              gifts={data.promoGifts ?? []}
              onEnabledChange={(promo) => update({ promo })}
              onGiftsChange={(promoGifts) => update({ promoGifts })}
            />
          )}

          <div className="flex flex-col gap-1">
            <label htmlFor={monthId} className="text-sm font-semibold text-tcg-heading">
              {t('orders.registration')}
            </label>
            <select id={monthId} value={formatYearMonth(registration)} onChange={(event) => update({ registrationMonth: event.target.value })} className={selectClass}>
              {monthOptions.map((option) => (
                <option key={formatYearMonth(option)} value={formatYearMonth(option)}>
                  {monthLabel(locale, option)}
                </option>
              ))}
            </select>
          </div>
        </>
      )}

      <fieldset className="flex min-w-0 flex-col gap-3">
        <legend className={legendClass}>{t(prospect ? 'orders.ordersLegendProspect' : 'orders.ordersLegendMonth')}</legend>
        <OrderLines lines={data.orders} invalid={parsed.invalid} onChange={(orders) => update({ orders })} />
      </fieldset>

      <fieldset className="flex min-w-0 flex-col gap-3">
        <legend className={legendClass}>{t('orders.partners.legend')}</legend>
        <p className="text-sm">
          {t('orders.partners.help')} {prospect && t('orders.partners.prospectHelp')}
        </p>
        {planMonths > 0 ? (
          <p className="text-sm font-semibold">{t('orders.plan.partnersNote')}</p>
        ) : (
          <PartnerList partners={data.partners} market={SPAIN} onChange={(partners) => update({ partners })} />
        )}
      </fieldset>

      {hasInput && <OrdersResult simulation={simulation} market={SPAIN} fastTrack={fastTrack} dates={dates} founderSet={founderSet} withoutFounder={withoutFounder} />}
      {withFastTrack && (
        <FastTrackPlanSection
          market={SPAIN}
          months={planMonths}
          partnerLevel={planPartnerLevel}
          plan={plan}
          euroPerPoint={euroPerPoint}
          registrationLabel={shortMonthLabel(locale, registration)}
          monthLabels={fastTrackMonths}
          onMonthsChange={(months) => update({ planMonths: months })}
          onPartnerLevelChange={(level) => update({ planPartnerLevel: level })}
        />
      )}

      {prospect && starter.founderSets && !founderSet && hasInput && <p className="text-sm font-semibold">{t('orders.comparison.choose')}</p>}

      {prospect && dates && (
        <ProspectSheets
          prospectName={data.prospectName ?? ''}
          onProspectNameChange={(prospectName) => update({ prospectName })}
          simulation={hasInput ? simulation : null}
          orders={parsed.orders}
          starter={starter}
          founderSet={founderSet}
          fastTrack={fastTrack}
          registration={monthLabel(locale, registration)}
          dates={dates}
          fastTrackMonths={fastTrackMonths}
          registrationShort={shortMonthLabel(locale, registration)}
          plan={plan}
          euroPerPoint={euroPerPoint}
          comparison={comparison}
          promoGifts={promoGifts}
          today={today}
        />
      )}

      <ul className="flex list-disc flex-col gap-1 pl-5 text-sm">
        <li>{t('orders.notes.estimate')}</li>
        {prospect && <li>{t('orders.notes.firstStatement')}</li>}
        {withFastTrack && <li>{t('orders.notes.fastTrack')}</li>}
      </ul>

      {!isEmptyOrdersData(data) && (
        <button type="button" onClick={reset} className="self-end text-sm font-semibold text-tcg-primary underline">
          {t('orders.reset')}
        </button>
      )}
    </div>
  )
}
