import { renderToStaticMarkup } from 'react-dom/server'
import { I18nextProvider } from 'react-i18next'
import { describe, expect, it } from 'vitest'
import { findMarket } from '../../domain/commission'
import { CAPS_MOVE_ID, FOUNDER_SETS, FOUR_STEPS_ID, fastTrackMonth, planFastTrack, findFounderSet, founderOption, simulateOrders, startingCost } from '../../domain/orders'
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
const months = ['ene 27', 'feb 27', 'mar 27', 'abr 27', 'may 27', 'jun 27', 'jul 27', 'ago 27']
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
        cost={startingCost(34, medium, simulation.result.amount + fastTrack.bonus)}
        dates={{ statement: 'enero de 2027', payDate: '14 de febrero de 2027' }}
        fastTrackMonths={months}
        registrationShort="dic 26"
        plan={null}
        euroPerPoint={1}
      />,
    )
    expect(html).toContain('Simulación para Empresa Ejemplo')
    expect(html).toContain('Preparada por Socia Ejemplo')
    expect(html).toContain('600 000 000 · socia@example.com')
    expect(html).toContain('Alta con Starter set Business Booster + Founder Bonus fresh & beautiful medium · ventas a clientas por 995,00 € · sin socias activas')
    expect(html).toContain('Primer mes contable: enero de 2027')
    expect(html).toContain('5 × FRESH skin care set medium - alternative toner')
    expect(html).toContain('637,2')
    expect(html).toContain('343,92 €')
    expect(html).toContain('Por encima de la inversión inicial')
    expect(html).toContain('36,52 €')
    expect(html).toContain('Mes 1 (ene 27): meta 2 con 0 socias activas → 100,00 €')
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
        cost={startingCost(34, null, simulation.result.amount)}
        dates={{ statement: 'enero de 2027', payDate: '14 de febrero de 2027' }}
        fastTrackMonths={months}
        registrationShort="dic 26"
        plan={null}
        euroPerPoint={1}
      />,
    )
    expect(html).toContain('Alta con Starter set Business Booster · ventas a clientas por 995,00 € · 2 socias directas activas')
    expect(html).toContain('Nueva socia')
    expect(html).toContain('Socia 2')
    expect(html).toContain('385 puntos')
    expect(html).toContain('Mes contable')
    expect(html).toContain('ago 27')
    expect(html).toContain('Meta mínima')
  })

  it('FTP-05: the Fast Track plan says what to do month by month and what the last month would bring', async () => {
    const simulation = simulateOrders({ orders, founderSet: medium, partners: [1] }, spain)
    const fastTrack = fastTrackMonth(1, simulation.result.level, 1)
    const html = await render(
      <SimulationSheet
        {...header}
        simulation={simulation}
        market={spain}
        orders={orders}
        starter={starter}
        founderSet={medium}
        fastTrack={fastTrack}
        cost={startingCost(34, medium, simulation.result.amount + fastTrack.bonus)}
        dates={{ statement: 'enero de 2027', payDate: '14 de febrero de 2027' }}
        fastTrackMonths={months}
        registrationShort="dic 26"
        plan={planFastTrack(spain, 4, 110, simulation.ct)}
        euroPerPoint={2}
      />,
    )
    expect(html).toContain('plan de 4 meses con una socia nueva cada mes')
    expect(html).toContain('Plan Fast Track: qué hacer mes a mes')
    expect(html).toContain('Conseguir 2870 puntos (≈ 5740,00 € en pedidos)')
    expect(html).toContain('dar de alta a la socia 2')
    expect(html).toContain('Socia 1: alta en dic 26')
    expect(html).toContain('En la 4.ª liquidación (abr 27) se conseguiría')
    expect(html).toContain('bono Fast Track 2000,00 €')
    expect(html).toContain('>Total</th>')
    expect(html).toContain('Total del plan (4 meses)')
    expect(html).toContain('Cada socia nueva puede seguir este mismo plan: llegar a la meta 3 (825 puntos)')
    expect(html).not.toContain('ago 27')
    expect(html).not.toMatch(/\b(tu|tus|te|Tu|Tus)\b/)
  })

  it('O-06: the comparison sheet lists every Founder Bonus Set with its final cost', async () => {
    const html = await render(
      <FounderOptionsSheet {...header} options={FOUNDER_SETS.map((set) => founderOption(set, 34, spain))} market={spain} starter={starter} selectedId="fresh-medium" />,
    )
    for (const set of FOUNDER_SETS) expect(html).toContain(set.name)
    expect(html).toContain('272,49 €')
  })

  it('shows the included discount and limits the Spanish gift to the ES market', async () => {
    for (const market of [spain, findMarket('DE')!]) {
      const options = FOUNDER_SETS.map((set) => founderOption(set, starter.price, market))
      const html = await render(<FounderOptionsSheet {...header} options={options} market={market} starter={starter} selectedId="" />)
      expect(html).toContain('Ahorro del 30 %')
      expect(html).toContain('ya incluyen el descuento')
      expect(html).toContain('269,90 €')
      expect(html.includes('valorado en 169 €')).toBe(market.country === 'ES')
      expect(html.includes('fresh-date-set-es.webp')).toBe(market.country === 'ES')
      expect(html.includes('FRESH Date Set ES')).toBe(market.country === 'ES')
    }
  })
})

describe('compact simulation sheet for long scenarios', () => {
  const sheet = async (lines: typeof orders, prospectName: string) => {
    const simulation = simulateOrders({ orders: lines, founderSet: medium, partners: [] }, spain)
    return render(
      <SimulationSheet
        {...header}
        prospectName={prospectName}
        simulation={simulation}
        market={spain}
        orders={lines}
        starter={starter}
        founderSet={medium}
        fastTrack={null}
        cost={startingCost(34, medium, simulation.result.amount)}
        dates={{ statement: 'enero de 2027', payDate: '14 de febrero de 2027' }}
        fastTrackMonths={months}
        registrationShort="dic 26"
        plan={null}
        euroPerPoint={1}
      />,
    )
  }

  it('lists up to six order lines in two columns, with the usual title size', async () => {
    const html = await sheet(orders, 'Empresa Ejemplo')
    expect(html).toContain('grid-cols-2')
    expect(html).toContain('text-[17pt]')
  })

  it('lists more order lines in three columns and shrinks a long title', async () => {
    const many = ['BCE', 'BCL', 'BCM', 'BAC', 'BAS', 'CDG', 'CIV'].map((productId) => ({ productId, quantity: 1 }))
    const html = await sheet(many, 'Nombre Muy Largo De Empresa Ejemplo Sociedad Limitada')
    expect(html).toContain('grid-cols-3')
    expect(html).toContain('text-[13pt]')
  })

  it('names the brand, the document and the page in the footer (D-038)', async () => {
    const html = await sheet(orders, 'Empresa Ejemplo')
    expect(html).toContain('The Crazy Greens · Calculadora de comisiones')
    expect(html).toContain('The Crazy Greens · Simulación para Empresa Ejemplo · Precios y puntos de la tienda de España')
    expect(html).toContain('Página 2')
    expect(html).not.toContain('uppercase tracking-wide text-tcg-heading')
  })
})
