import { renderToStaticMarkup } from 'react-dom/server'
import { I18nextProvider } from 'react-i18next'
import { describe, expect, it } from 'vitest'
import { findMarket } from '../../domain/commission'
import { FOUR_STEPS_ID, compareStarterSets, findFounderSet, findProduct, type Product, type StarterSetId } from '../../domain/orders'
import { createAppI18n } from '../../i18n'
import { StartSheet } from './StartSheet'

const spain = findMarket('ES')!
const months = ['ene 27', 'feb 27', 'mar 27', 'abr 27', 'may 27', 'jun 27', 'jul 27', 'ago 27']

async function render(starter: StarterSetId, quantity: number, promoGifts: readonly Product[] = []) {
  const founder = starter === 'businessBooster' ? findFounderSet('fresh-medium')! : null
  const i18n = await createAppI18n('es-ES')
  return renderToStaticMarkup(
    <I18nextProvider i18n={i18n}>
      <StartSheet
        market={spain}
        starter={starter}
        promoGifts={promoGifts}
        comparison={compareStarterSets([{ productId: FOUR_STEPS_ID, quantity }], founder, [], spain)}
        registration="diciembre de 2026"
        dates={{ statement: 'enero de 2027', payDate: '14 de febrero de 2027' }}
        fastTrackMonths={months}
        prospectName="Empresa Ejemplo"
        contact={{ name: 'Socia Ejemplo', phone: '', email: '' }}
        today={new Date('2026-12-17T12:00:00Z')}
      />
    </I18nextProvider>,
  ).replace(/[\u00a0\u202f]/g, ' ')
}

describe('StartSheet: first page of the simulation PDF (D-033)', () => {
  it('SC-03: Business Booster chosen: contents, dates, both options and the Fast Track boost', async () => {
    const html = await render('businessBooster', 4)
    expect(html).toContain('Cómo arrancar el negocio')
    expect(html).toContain('8 vales de 20 € para nuevos clientes')
    expect(html).toContain('Acceso a la Online Office')
    expect(html).toContain('como muy tarde el 14 de febrero de 2027')
    expect(html).toContain('ene 27 – ago 27')
    // SC-01: 75,94 € with Basic, 269,20 € with the Business Booster and the Founder Bonus Set.
    expect(html).toContain('75,94 €')
    expect(html).toContain('269,20 €')
    expect(html).toContain('la primera liquidación estimada sería 193,26 € más alta')
    expect(html).toContain('4 × 2000,00 € = 8000,00 € en bonos Fast Track')
    expect(html).toContain('no es una promesa de ingresos')
    expect(html).not.toMatch(/\b(tu|tus|te|Tu|Tus)\b/)
  })

  it('SC-04: Basic chosen and below level 2: no Fast Track and no bonus difference', async () => {
    const html = await render('basic', 2)
    expect(html).toContain('Sin Fast Track con el alta Basic')
    expect(html).toContain('no llega a la meta 2')
  })

  it('SC-05: shows the new-partner promotion gifts with their value and the ROI note (D-034)', async () => {
    const eyeSerum = findProduct('BAS')!
    const html = await render('businessBooster', 4, [eyeSerum, eyeSerum])
    expect(html).toContain('Promo de socias nuevas: regalo con el alta')
    expect(html).toContain('Productos de regalo (promo)')
    const value = (Math.round(eyeSerum.price * 2 * 100) / 100).toFixed(2).replace('.', ',')
    expect(html).toContain(`Valor de catálogo: ${value} €`)
    expect(html).toContain('Registro de Operadores Intracomunitarios')
    expect((await render('businessBooster', 4)).includes('Productos de regalo')).toBe(false)
  })
})
