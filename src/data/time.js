/*
 * Workspace clock and reporting periods.
 * AS_OF is the date the mock intelligence was last compiled; periods
 * are real date ranges so module content can be scoped to them.
 */

export const AS_OF = '2026-12-21'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function parts(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  return { y, m, d }
}

/* "2026-12-17" → "Dec 17, 2026". Timezone-free by design. */
export function formatDate(iso, { year = true } = {}) {
  if (!iso) return 'Date not captured'
  const { y, m, d } = parts(iso)
  return year ? `${MONTHS[m - 1]} ${d}, ${y}` : `${MONTHS[m - 1]} ${d}`
}

/* "Dec 1–21, 2026" or "Nov 22 – Dec 21, 2026" */
export function formatRange(from, to) {
  const a = parts(from)
  const b = parts(to)
  if (a.y === b.y && a.m === b.m) return `${MONTHS[a.m - 1]} ${a.d}–${b.d}, ${b.y}`
  if (a.y === b.y) return `${MONTHS[a.m - 1]} ${a.d} – ${MONTHS[b.m - 1]} ${b.d}, ${b.y}`
  return `${formatDate(from)} – ${formatDate(to)}`
}

/* ISO strings compare correctly as strings. */
export function inRange(iso, from, to) {
  return Boolean(iso) && iso >= from && iso <= to
}

export function covers(window, from, to) {
  return Boolean(window) && window.from <= from && window.to >= to
}

/* Day position of an ISO date between two others, 0–1. */
export function positionInRange(iso, from, to) {
  const t = (s) => Date.UTC(...(([y, m, d]) => [y, m - 1, d])(s.split('-').map(Number)))
  const span = t(to) - t(from)
  return span <= 0 ? 0 : (t(iso) - t(from)) / span
}

const period = (id, from, to, description) => ({ id, from, to, description, label: formatRange(from, to) })

export const reportingPeriods = [
  period('mtd', '2026-12-01', AS_OF, 'Month to date'),
  period('7d', '2026-12-15', AS_OF, 'Last 7 days'),
  period('30d', '2026-11-22', AS_OF, 'Last 30 days'),
  period('qtd', '2026-10-01', AS_OF, 'Quarter to date'),
]

export const DEFAULT_PERIOD_ID = 'mtd'
