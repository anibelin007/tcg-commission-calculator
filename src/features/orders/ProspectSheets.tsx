import { useTranslation } from 'react-i18next'
import { findMarket } from '../../domain/commission'
import { FOUNDER_SETS, founderOption, startingCost, type FastTrackMonth, type FastTrackPlan, type FounderSet, type OrderLine, type OrderSimulation, type Product, type StarterOutcome, type StarterSetId } from '../../domain/orders'
import { SHEET_CONTACT_STORAGE_KEY, initialSheetContact, isEmptySheetContact, isSheetContact } from '../../state/sheet-contact'
import { useRememberableState } from '../../state/use-session-state'
import { FounderOptionsSheet } from './FounderOptionsSheet'
import { printSheet } from './print-sheet'
import { PrintPortal } from './PrintPortal'
import { partnersPart } from './scenario'
import { SheetDetails } from './SheetDetails'
import { SimulationSheet } from './SimulationSheet'
import { StartSheet } from './StartSheet'

/** Only the Spanish points table exists so far (Q-15, D-027). */
const SPAIN = findMarket('ES')!

interface ProspectSheetsProps {
  prospectName: string
  onProspectNameChange: (name: string) => void
  /** Null while there is nothing to simulate. */
  simulation: OrderSimulation | null
  orders: readonly OrderLine[]
  starter: { id: StarterSetId; price: number; founderSets: boolean }
  founderSet: FounderSet | null
  fastTrack: FastTrackMonth | null
  /** Planned registration month, formatted. */
  registration: string
  dates: { statement: string; payDate: string }
  /** The 8 Fast Track accounting months from the first statement, formatted short. */
  fastTrackMonths: readonly string[]
  /** Registration month, formatted short. */
  registrationShort: string
  /** Fast Track plan (PF-10), if any. */
  plan: FastTrackPlan | null
  euroPerPoint: number
  /** The same example with each registration option, for the first page (D-033). */
  comparison: Record<StarterSetId, StarterOutcome> | null
  /** Products of the new-partner promotion (D-034), if any. */
  promoGifts: readonly Product[]
  today: Date
}

/** PDF sheets of a prospect simulation (D-028): details form, print buttons and the A4 sheets. */
export function ProspectSheets(props: ProspectSheetsProps) {
  const { t } = useTranslation('calculator')
  const { simulation, starter, founderSet, prospectName } = props
  const contact = useRememberableState(SHEET_CONTACT_STORAGE_KEY, initialSheetContact, isSheetContact, isEmptySheetContact)
  const starterSheet = { name: t(`orders.modality.${starter.id}`), price: starter.price }
  const fileName = (key: string, ...extra: string[]) => [t(key), prospectName.trim(), ...extra].filter(Boolean).join(' – ')
  // The founder set and the partners tell apart several simulations for the same person.
  const simulationFile = () =>
    fileName('orders.sheet.fileSimulation', founderSet?.name.replace(/^Founder Bonus /, '') ?? '', partnersPart((key, options) => t(key, options), simulation?.partnerPoints.length ?? 0), props.plan ? t('orders.sheet.filePlan', { count: props.plan.months }) : '')
  const header = { registration: props.registration, prospectName, contact: contact.state, today: props.today }

  return (
    <>
      <SheetDetails
        prospectName={prospectName}
        onProspectNameChange={props.onProspectNameChange}
        contact={contact.state}
        onContactChange={contact.setState}
        remember={contact.remember}
        onRememberChange={contact.setRemember}
        onPrintSimulation={simulation ? () => printSheet('simulation', simulationFile()) : null}
        onPrintFounders={starter.founderSets ? () => printSheet('founders', fileName('orders.sheet.fileFounders')) : null}
      />
      {simulation && (
        <PrintPortal kind="simulation">
          {props.comparison && (
            <StartSheet
              {...header}
              market={SPAIN}
              starter={starter.id}
              comparison={props.comparison}
              promoGifts={props.promoGifts}
              dates={props.dates}
              fastTrackMonths={props.fastTrackMonths}
            />
          )}
          <SimulationSheet
            {...header}
            simulation={simulation}
            market={SPAIN}
            orders={props.orders}
            starter={starterSheet}
            founderSet={founderSet}
            fastTrack={props.fastTrack}
            cost={startingCost(starter.price, founderSet, simulation.result.amount + (props.fastTrack?.bonus ?? 0))}
            dates={props.dates}
            fastTrackMonths={props.fastTrackMonths}
            registrationShort={props.registrationShort}
            plan={props.plan}
            euroPerPoint={props.euroPerPoint}
          />
        </PrintPortal>
      )}
      {starter.founderSets && (
        <PrintPortal kind="founders">
          <FounderOptionsSheet
            {...header}
            options={FOUNDER_SETS.map((set) => founderOption(set, starter.price, SPAIN))}
            market={SPAIN}
            starter={starterSheet}
            selectedId={founderSet?.id ?? ''}
          />
        </PrintPortal>
      )}
    </>
  )
}
