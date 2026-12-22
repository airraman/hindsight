/*
 * Intelligence repository — the only way components read intelligence.
 * Today it serves in-memory mock workspaces. Swap these functions for
 * API calls later and the module components stay unchanged.
 */
import { nikeWorkspace } from './nike'
import { covers, inRange } from './time'

const workspaces = { nike: nikeWorkspace }

export function getWorkspace(clientId) {
  return workspaces[clientId] ?? null
}

const byDateDesc = (a, b) => (b.date ?? '').localeCompare(a.date ?? '')

export function getSources(ws, ids = []) {
  return ids.map((id) => ws.sources.find((s) => s.id === id)).filter(Boolean)
}

export function getFinding(ws, id) {
  return ws.findings.find((f) => f.id === id)
}

export function getFindings(ws, ids = []) {
  return ids.map((id) => getFinding(ws, id)).filter(Boolean)
}

export function findingsFor(ws, { module, section, subject } = {}) {
  return ws.findings
    .filter((f) => (!module || f.module === module) && (!section || f.section === section) && (!subject || f.subject === subject))
    .sort(byDateDesc)
}

/* Interpretations that rest on any of the given findings. */
export function interpretationsFor(ws, findingIds) {
  return ws.interpretations.filter((i) => i.findingIds.some((id) => findingIds.includes(id)))
}

export function interpretationById(ws, id) {
  return ws.interpretations.find((i) => i.id === id)
}

export function interpretationsInScope(ws, scope) {
  return ws.interpretations.filter((i) => i.scope === scope)
}

export function isInPeriod(finding, period) {
  return inRange(finding.date, period.from, period.to)
}

/*
 * Activity status for each competitor in a reporting period:
 *   new          — at least one dated finding falls in the period
 *   none         — no findings, and our newsroom coverage spans the period
 *   insufficient — no findings, and coverage does not span the period
 */
export function competitorActivity(ws, period) {
  return ws.competitors.map((competitor) => {
    const all = findingsFor(ws, { module: 'competitive-intelligence', subject: competitor.id })
    const items = all.filter((f) => isInPeriod(f, period))
    let status = 'insufficient'
    if (items.length) status = 'new'
    else if (covers(competitor.coverage, period.from, period.to)) status = 'none'
    return { competitor, status, items, latest: all.find((f) => f.date && f.date < period.from) ?? null }
  })
}

/*
 * Cross-module relationships for a finding, with the related finding
 * resolved. Links are undirected for display.
 */
export function relatedFindings(ws, findingId) {
  return (ws.relationships ?? [])
    .filter((r) => r.from === findingId || r.to === findingId)
    .map((r) => ({ ...r, finding: getFinding(ws, r.from === findingId ? r.to : r.from) }))
    .filter((r) => r.finding)
}

/* All SWOT points in one list, tagged with their quadrant. */
export function swotPoints(ws) {
  return Object.entries(ws.swot ?? {}).flatMap(([quadrant, points]) => points.map((pt) => ({ ...pt, quadrant })))
}

/* Dev-time integrity check: every reference must resolve. */
export function validateWorkspace(ws) {
  const problems = []
  const sourceIds = new Set(ws.sources.map((s) => s.id))
  const findingIds = new Set(ws.findings.map((f) => f.id))
  ws.findings.forEach((f) => f.sourceIds.forEach((id) => !sourceIds.has(id) && problems.push(`${f.id} → missing source ${id}`)))
  ws.interpretations.forEach((i) => i.findingIds.forEach((id) => !findingIds.has(id) && problems.push(`${i.id} → missing finding ${id}`)))
  Object.entries(ws.moduleSummaries).forEach(([m, s]) =>
    s.findingIds.forEach((id) => !findingIds.has(id) && problems.push(`summary ${m} → missing finding ${id}`)),
  )
  ws.worthSharing.forEach((w) => !sourceIds.has(w.sourceId) && problems.push(`${w.id} → missing source ${w.sourceId}`))

  const need = (owner, ids = []) => ids.forEach((id) => !findingIds.has(id) && problems.push(`${owner} → missing finding ${id}`))
  ;(ws.relationships ?? []).forEach((r) => need(r.id, [r.from, r.to]))
  ;(ws.signals ?? []).forEach((sg) => need(sg.id, [...sg.findingIds, ...sg.observedFindingIds]))
  ;(ws.signalsConsidered ?? []).forEach((sg) => need(`considered "${sg.title}"`, sg.findingIds))
  if (ws.signals && ws.signals.length !== 3) problems.push(`signal radar must hold exactly 3 signals (has ${ws.signals.length})`)
  const points = swotPoints(ws)
  const pointIds = new Set(points.map((pt) => pt.id))
  points.forEach((pt) => (pt.findingIds.length ? need(pt.id, pt.findingIds) : problems.push(`${pt.id} → no supporting finding`)))
  ;(ws.swotTensions ?? []).forEach((t) => {
    t.pointIds.forEach((id) => !pointIds.has(id) && problems.push(`${t.id} → missing SWOT point ${id}`))
    need(t.id, t.findingIds)
  })
  const signalIds = new Set((ws.signals ?? []).map((sg) => sg.id))
  ;(ws.opportunities ?? []).forEach((op) => {
    if (!op.findingIds.length) problems.push(`${op.id} → no supporting finding`)
    need(op.id, [...op.findingIds, ...op.trigger.findingIds])
    op.signalIds.forEach((id) => !signalIds.has(id) && problems.push(`${op.id} → missing signal ${id}`))
    op.swotIds.forEach((id) => !pointIds.has(id) && problems.push(`${op.id} → missing SWOT point ${id}`))
  })
  ;(ws.noResponseNeeded ?? []).forEach((n) => need('no-response', [n.findingId]))
  return problems
}

if (import.meta.env?.DEV) {
  Object.entries(workspaces).forEach(([id, ws]) => {
    const problems = validateWorkspace(ws)
    if (problems.length) console.warn(`[hindsight] ${id} workspace has broken references:\n${problems.join('\n')}`)
  })
}
