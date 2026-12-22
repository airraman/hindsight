/*
 * Read-side helpers over the admin store's tables. Components read
 * through these rather than reaching into table arrays directly.
 */
import { getClient as getBuiltInClient } from '../clients'
import { TOTAL_RESEARCH_MS, RESEARCH_CATEGORIES } from './options'
import { geographyLabel, industryLabel } from './simulation'

export const configFor = (state, clientId) => state.researchConfigs.find((c) => c.clientId === clientId) ?? null
export const competitorsFor = (state, clientId) => state.competitors.filter((c) => c.clientId === clientId)
export const latestJobFor = (state, clientId) =>
  state.researchJobs.filter((j) => j.clientId === clientId).sort((a, b) => (b.startedAt ?? '').localeCompare(a.startedAt ?? ''))[0] ?? null
export const summaryFor = (state, jobId) => state.researchSummaries.find((s) => s.jobId === jobId) ?? null
export const repositoryFor = (state, clientId) => state.repositories.find((r) => r.clientId === clientId) ?? null
export const runningJobs = (state) => state.researchJobs.filter((j) => j.status === 'running')
export const jobEndsAt = (job) => Date.parse(job.startedAt) + TOTAL_RESEARCH_MS

/*
 * The shape the workspace shell consumes ({ id, name, sector, market,
 * updatedAt, notice, kind }). Built-in profiles pass through; onboarded
 * clients are described from their admin records.
 */
export function toWorkspaceClient(state, record) {
  const builtIn = getBuiltInClient(record.id)
  if (builtIn) return builtIn
  const config = configFor(state, record.id)
  const job = latestJobFor(state, record.id)
  return {
    id: record.id,
    name: record.name,
    kind: 'demo',
    sector: industryLabel(record.industryId),
    market: [geographyLabel(config?.geography), record.headquarters?.trim()].filter(Boolean).join(' · '),
    updatedAt: job?.completedAt?.slice(0, 10) ?? null,
    notice: { title: 'Demonstration workspace', text: 'Simulated research · no sources accessed' },
  }
}

/* Clients whose repository is ready, in onboarding order. */
export function workspaceClients(state) {
  return state.clients.filter((c) => c.status === 'ready').map((c) => toWorkspaceClient(state, c))
}

/* Coverage of a client's research configuration, for the admin table. */
export function coverageFor(state, clientId) {
  const config = configFor(state, clientId)
  if (!config) return null
  return {
    categories: RESEARCH_CATEGORIES.map((c) => ({ id: c.id, label: c.label, covered: config.categoryIds.includes(c.id) })),
    covered: config.categoryIds.length,
    total: RESEARCH_CATEGORIES.length,
    historyYears: config.historyYears,
    geography: geographyLabel(config.geography),
  }
}
