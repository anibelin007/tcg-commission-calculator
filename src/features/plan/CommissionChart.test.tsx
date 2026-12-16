import { renderToStaticMarkup } from 'react-dom/server'
import { I18nextProvider } from 'react-i18next'
import { describe, expect, it } from 'vitest'
import { computeCommission, findMarket, type CommissionInput } from '../../domain/commission'
import { createAppI18n } from '../../i18n'
import { CommissionChart } from './CommissionChart'

describe('CommissionChart (PF-04)', () => {
  it('draws one series with the current position and no table of other levels', async () => {
    const market = findMarket('ES')!
    const input: CommissionInput = { customerTurnover: 500, generationVolumes: [], teamVolumes: [] }
    const i18n = await createAppI18n('es-ES')
    const html = renderToStaticMarkup(
      <I18nextProvider i18n={i18n}>
        <CommissionChart input={input} market={market} current={computeCommission(input, market)} nextExtraOwn={325} />
      </I18nextProvider>,
    )
    expect(html).toContain('Tu comisión estimada según tu VC')
    expect(html).toContain('Previsión')
    expect(html.match(/<path /g)).toHaveLength(2) // area wash + line
    expect(html).not.toContain('<table')
  })

  it('adds a dashed line and a «today» point with what has been made so far (D-032)', async () => {
    const market = findMarket('ES')!
    const forecast: CommissionInput = { customerTurnover: 500, generationVolumes: [1500], teamVolumes: [1500] }
    const today: CommissionInput = { customerTurnover: 300, generationVolumes: [500], teamVolumes: [500] }
    const i18n = await createAppI18n('es-ES')
    const html = renderToStaticMarkup(
      <I18nextProvider i18n={i18n}>
        <CommissionChart input={forecast} market={market} current={computeCommission(forecast, market)} nextExtraOwn={null} today={{ input: today, current: computeCommission(today, market) }} />
      </I18nextProvider>,
    )
    expect(html).toContain('Con lo que llevan hoy tus patas')
    expect(html).toContain('Hoy')
    expect(html.match(/<path /g)).toHaveLength(3) // area wash + forecast line + today line
    expect(html).toContain('stroke-dasharray="6 4"')
  })
})
