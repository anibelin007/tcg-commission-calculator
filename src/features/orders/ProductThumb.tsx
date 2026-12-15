interface ProductThumbProps {
  /** Photo URL; without one, a tile with the name. */
  src: string | undefined
  name: string
  /** Tailwind size classes of the square, e.g. `size-14`. */
  className?: string
}

/** Product photo, or a neutral tile with the product name when there is no photo (D-029). */
export function ProductThumb({ src, name, className = 'size-14' }: ProductThumbProps) {
  if (src) return <img src={src} alt="" className={`${className} shrink-0 object-contain`} />
  return (
    <span aria-hidden="true" className={`${className} flex shrink-0 items-center justify-center overflow-hidden rounded bg-tcg-surface-strong p-1 text-center text-[0.6rem] leading-tight font-semibold break-all text-tcg-heading`}>
      {shortName(name)}
    </span>
  )
}

/** «FRESH skin care set medium - alternative toner» → «skin care set medium»; «RINGANAflx (Set)» → «RINGANAflx». */
function shortName(name: string): string {
  return (name.replace(/^(FRESH|CAPS|Founder Bonus) /i, '').split(' - ')[0] ?? name).replace(/(, Set of \d+| \(Set\))$/, '')
}
