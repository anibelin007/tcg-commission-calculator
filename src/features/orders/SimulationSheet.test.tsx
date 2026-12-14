import { renderToStaticMarkup } from 'react-dom/server'
import { I18nextProvider } from 'react-i18next'
import { describe, expect, it } from 'vitest'
import { findMarket } from '../../domain/commission'
import { CAPS_MOVE_ID, FOUNDER_SETS, FOUR_STEPS_ID, fastTrackMonth, findFounderSet, founderOption, simulateOrders, startingCost } from '../../domain/orders'
import { createAppI18n } from '../../i18n'
import { FounderOptionsSheet } from './FounderOptionsSheet'
import { SimulationSheet } from './SimulationSheet'

const spain = findMarket('ES')!
const medium = findFounderSet('fresh-medium')!
const orders = [
  { productId: FOUR_STEPS_ID, quantity: 5 },
  { productId: CAPS_MOVE_ID, quantity: 5 },
]
const header = {
  prospectName: 'Empresa Ejemplo',
  registration: 'diciembre de 2026',
  contact: { name: 'Socia Ejemplo', phone: '600 000 000', email: 'socia@example.com' },
  today: new Date('2026-12-14T12:00:00Z'),
}
const starter = { name: 'Starter set Business Booster', price: 34 }

async function render(element: React.JSX.Element) {
  const i18n = await createAppI18n('es-ES')
  return renderToStaticMarkup(<I18nextProvider i18n={i18n}>{element}</I18nextProvider>).replace(/[\u00a0\u202f]/g, ' ').replaceAll('&amp;', '&')
}

describe('PDF sheets (D-028, D-029)', () => {
  it('O-05: the simulation sheet shows names, contact, CT, commission, Fast Track and the starting cost', async () => {
    const simulation = simulateOrders({ orders, founderSet: medium, partners: [] }, spain)
    const fastTrack = fastTrackMonth(1, simulation.result.level, 0)
    const html = await render(
      <SimulationSheet
        {...header}
        simulation={simulation}
        market={spain}
        orders={orders}
        starter={starter}
        founderSet={medium}
        fastTrack={fastTrack}
        withoutFounder={null}
        cost={startingCost(34, medium, simulation.result.amount + fastTrack.bonus)}
        dates={{ statement: 'enero de 2027', payDate: '14 de febrero de 2027' }}
      />,
    )
    expect(html).toContain('Simulación para Empresa Ejemplo')
    expect(html).toContain('Preparada por Socia Ejemplo')
    expect(html).toContain('600 000 000 · socia@example.com')
    expect(html).toContain('Primera liquidación: enero de 2027')
    expect(html).toContain('5 × FRESH skin care set medium - alternative toner')
    expect(html).toContain('637,2')
    expect(html).toContain('343,92 €')
    expect(html).toContain('Por encima de la inversión inicial')
    expect(html).toContain('cubriría toda la inversión inicial de 307,40 € y la superaría en 36,52 €')
    expect(html).toContain('no es una promesa de ingresos')
    // Neutral tone (PO, 2026-12-14): the sheet never addresses the reader as «tú».
    expect(html).not.toMatch(/\b(tu|tus|te|Tu|Tus)\b/)
  })

  it('draws the team around the new partner', async () => {
    const simulation = simulateOrders({ orders, founderSet: null, partners: [1, 2] }, spain)
    const html = await render(
      <SimulationSheet
        {...header}
        prospectName=""
        simulation={simulation}
        market={spain}
        orders={orders}
        starter={starter}
        founderSet={null}
        fastTrack={fastTrackMonth(1, simulation.result.level, 2)}
        withoutFounder={null}
        cost={startingCost(34, null, simulation.result.amount)}
        dates={{ statement: 'enero de 2027', payDate: '14 de febrero de 2027' }}
      />,
    )
    expect(html).toContain('Nueva socia')
    expect(html).toContain('Socia 2')
    expect(html).toContain('385 puntos')
    expect(html).toContain('escalón alcanzado')
  })

  it('O-06: the comparison sheet lists every Founder Bonus Set with its final cost', async () => {
    const html = await render(
      <FounderOptionsSheet {...header} options={FOUNDER_SETS.map((set) => founderOption(set, 34, spain))} market={spain} starter={starter} selectedId="fresh-medium" />,
    )
    for (const set of FOUNDER_SETS) expect(html).toContain(set.name)
    expect(html).toContain('272,49 €')
  })
})
