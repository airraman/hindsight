/*
 * Admin seed — the starting state of the admin store, shaped as the
 * tables a future Supabase schema would hold. Each table is a flat
 * array of rows keyed by `id`, related by foreign keys (`clientId`,
 * `jobId`, `configId`). Nothing here is Nike-specific in structure;
 * Nike is simply the one existing row.
 *
 *   clients            company profile + lifecycle status
 *   competitors        approved competitor set, one row per competitor
 *   researchConfigs    what research was requested
 *   researchJobs       a research run and its timing
 *   researchSummaries  the completion summary of a finished job
 *   repositories       the client's intelligence repository descriptor
 */
import { clients as profiles } from '../clients'
import { competitors as nikeCompetitors } from '../nike/profile'
import { AS_OF } from '../time'
import { RESEARCH_CATEGORIES } from './options'

const NIKE_WEBSITES = { adidas: 'adidas.com', puma: 'puma.com', 'new-balance': 'newbalance.com', on: 'on.com' }
const nike = profiles.find((p) => p.id === 'nike')

export const seed = {
  clients: [
    {
      id: nike.id,
      name: nike.name,
      website: 'nike.com',
      headquarters: 'Beaverton, Oregon',
      industryId: 'athletic',
      description: '',
      status: 'ready',
      kind: 'live', // live = compiled public-source intelligence; demo = simulated
      createdAt: AS_OF,
    },
  ],
  competitors: nikeCompetitors.map((c) => ({
    id: `nike--${c.id}`,
    clientId: 'nike',
    name: c.name,
    website: NIKE_WEBSITES[c.id] ?? '',
    description: c.detail,
    classification: c.id === 'on' ? 'emerging' : 'direct',
    origin: 'existing',
  })),
  researchConfigs: [
    {
      id: 'cfg-nike',
      clientId: 'nike',
      historyYears: 1,
      categoryIds: RESEARCH_CATEGORIES.map((c) => c.id),
      geography: { id: 'global', custom: '' },
    },
  ],
  researchJobs: [
    {
      id: 'job-nike',
      clientId: 'nike',
      configId: 'cfg-nike',
      status: 'complete',
      simulated: false,
      startedAt: null,
      completedAt: `${AS_OF}T00:00:00.000Z`,
    },
  ],
  researchSummaries: [],
  repositories: [],
  draft: null,
}
