import { renderToStaticMarkup } from 'react-dom/server'
import { I18nextProvider } from 'react-i18next'
import { describe, expect, it } from 'vitest'
import { findMarket } from '../../domain/commission'
import { findFounderSet, simulateOrders } from '../../domain/orders'
import { createAppI18n } from '../../i18n'
import { OrdersResult } from './OrdersResult'

const spain = findMarket('ES')!

describe('OrdersResult', () => {
  it('reminds that small commissions are paid as a voucher (D-008) with a translated text', async () => {
    const simulation = simulateOrders({ orders: [], founderSet: findFounderSet('fresh-medium'), partners: [] }, spain)
    const i18n = await createAppI18n('es-ES')
    const html = renderToStaticMarkup(
      <I18nextProvider i18n={i18n}>
        <OrdersResult simulation={simulation} market={spain} fastTrack={null} dates={null} founderSet={findFounderSet('fresh-medium')!} withoutFounder={null} />
      </I18nextProvider>,
    )
    expect(html).toContain('vale de descuento')
    expect(html).not.toContain('result.')
  })
})
