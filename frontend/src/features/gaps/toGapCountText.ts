const numberFormat = new Intl.NumberFormat()

/** A number of gaps, such as "1 gap" or "1,204 gaps". */
export function toGapCountText(count: number) {
  return `${numberFormat.format(count)} ${count === 1 ? 'gap' : 'gaps'}`
}
