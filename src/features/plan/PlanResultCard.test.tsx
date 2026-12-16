import { renderToStaticMarkup } from 'react-dom/server'
import { I18nextProvider } from 'react-i18next'
import { describe, expect, it } from 'vitest'
import { findMarket } from '../../domain/commission'
import { checkTarget, type Plan } from '../../domain/planning'
import { createAppI18n } from '../../i18n'
import { PlanResultCard } from './PlanResultCard'

const market = findMarket('ES')!

async function render(variant: 'forecast' | 'today', plan: Plan) {
  const i18n = await createAppI18n('es-ES')
  return renderToStaticMarkup(
    <I18nextProvider i18n={i18n}>
      <PlanResultCard variant={variant} title="Título" check={checkTarget(plan, market, 3)} plan={plan} market={market} target={3} />
    </I18nextProvider>,
  ).replace(/[\u00a0\u202f]/g, ' ')
}

describe('PlanResultCard (PF-02)', () => {
  it('says what is still missing for the target with the points made so far', async () => {
    // Level 3 (BR-07): CT 825, or CT 330 + TT-1 1,600; one leg of 500 does not count in TT-1.
    const html = await render('today', { ownCt: 300, legs: [500] })
    expect(html).toContain('Hasta hoy: VE 800')
    expect(html).toContain('te faltan 525 puntos de VC (825 en total)')
    expect(html).toContain('Hoy llegarías a la meta 1')
    expect(html).toContain('Comisión estimada con lo que llevas hasta hoy')
  })

  it('keeps the forecast wording for the forecast card', async () => {
    const html = await render('forecast', { ownCt: 900, legs: [] })
    expect(html).toContain('Con tu previsión: VE 900')
    expect(html).toContain('¡Con esta previsión llegas a la meta 3!')
  })
})
