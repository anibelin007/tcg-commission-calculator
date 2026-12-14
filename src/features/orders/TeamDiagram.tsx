interface TeamDiagramProps {
  /** Label of the centre: the new partner. */
  centre: string
  centrePoints: string
  /** One label and points text per active direct partner. */
  partners: readonly { label: string; points: string }[]
  /** Smaller boxes for the screen; the sheet uses the default. */
  compact?: boolean
}

/** Grid cells around the centre (row, column), in the order partners are placed. */
const AROUND = [
  [1, 2],
  [2, 1],
  [2, 3],
  [3, 2],
  [1, 1],
  [1, 3],
  [3, 1],
  [3, 3],
] as const

/** The new partner in the centre and her active direct partners around her (D-029). */
export function TeamDiagram({ centre, centrePoints, partners, compact = false }: TeamDiagramProps) {
  const placed = partners.slice(0, AROUND.length)
  const rest = partners.slice(AROUND.length)
  const box = compact ? 'px-2 py-1 text-xs' : 'px-3 py-1'
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="grid grid-cols-[repeat(3,minmax(0,8rem))] grid-rows-[repeat(3,auto)] place-items-center gap-2">
        <div
          style={{ gridRow: 2, gridColumn: 2 }}
          className={`flex aspect-square flex-col items-center justify-center rounded-full bg-tcg-heading text-center text-white ${compact ? 'size-20 text-xs' : 'size-22'}`}
        >
          <span className="line-clamp-2 max-w-full px-2 leading-tight font-semibold break-words">{centre}</span>
          <span>{centrePoints}</span>
        </div>
        {placed.map((partner, index) => (
          <div
            key={index}
            style={{ gridRow: AROUND[index]?.[0], gridColumn: AROUND[index]?.[1] }}
            className={`flex flex-col items-center rounded bg-tcg-surface-strong text-center text-tcg-heading ${box}`}
          >
            <span className="font-semibold">{partner.label}</span>
            <span>{partner.points}</span>
          </div>
        ))}
      </div>
      {rest.length > 0 && (
        <div className="flex flex-wrap justify-center gap-2">
          {rest.map((partner, index) => (
            <div key={index} className={`flex flex-col items-center rounded bg-tcg-surface-strong text-center text-tcg-heading ${box}`}>
              <span className="font-semibold">{partner.label}</span>
              <span>{partner.points}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
