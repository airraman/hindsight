/*
 * Simulated research — pure functions, no timers, no network.
 *
 * Progress is derived from a job's `startedAt` timestamp and the stage
 * durations, so it survives navigation and reloads: leaving the page
 * and coming back shows the run exactly where it would be.
 *
 * Completion figures are rule-based illustrations computed from the
 * research configuration. No source is accessed and no count reflects
 * real material; every consumer must label them illustrative.
 */
import { COMPETITOR_TYPES, GEOGRAPHIES, HISTORICAL_OPTIONS, INDUSTRIES, RESEARCH_CATEGORIES, RESEARCH_STAGES, TOTAL_RESEARCH_MS } from './options'

/* ---------- ids ---------- */

export function slugify(text) {
  return (
    text
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/&/g, ' and ')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 48) || 'client'
  )
}

export function uniqueId(base, taken) {
  const set = new Set(taken)
  if (!set.has(base)) return base
  let n = 2
  while (set.has(`${base}-${n}`)) n += 1
  return `${base}-${n}`
}

export function newId(prefix) {
  return `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`
}

/* ---------- labels ---------- */

export const industryLabel = (id) => INDUSTRIES.find((i) => i.id === id)?.label ?? 'Industry not specified'
export const categoryLabel = (id) => RESEARCH_CATEGORIES.find((c) => c.id === id)?.label ?? id
export const historyLabel = (years) => HISTORICAL_OPTIONS.find((h) => h.years === years)?.label ?? `${years} years`
export function geographyLabel(geo) {
  if (!geo) return 'Not set'
  if (geo.id === 'custom') return geo.custom?.trim() || 'Custom (not specified)'
  return GEOGRAPHIES.find((g) => g.id === geo.id)?.label ?? geo.id
}
export const competitorTypeLabel = (id) => COMPETITOR_TYPES[id]?.label ?? id

/* Normalize "https://www.Example.com/path" → "example.com/path". */
export function normalizeWebsite(url) {
  return url.trim().replace(/^https?:\/\//i, '').replace(/^www\./i, '').replace(/\/+$/, '').toLowerCase()
}

export function isValidWebsite(url) {
  return /^[a-z0-9-]+(\.[a-z0-9-]+)+(\/\S*)?$/i.test(normalizeWebsite(url))
}

/* ---------- validation ---------- */

export function validateProfile(p) {
  const errors = {}
  if (!p.name.trim()) errors.name = 'Enter the company name.'
  if (!p.website.trim()) errors.website = 'Enter the official website.'
  else if (!isValidWebsite(p.website)) errors.website = 'Enter a website such as example.com.'
  return errors
}

export function validateCompetitor(c) {
  const errors = {}
  if (!c.name.trim()) errors.name = 'Enter the competitor’s name.'
  if (c.website.trim() && !isValidWebsite(c.website)) errors.website = 'Enter a website such as example.com.'
  return errors
}

export function validateCompetitorSet(list) {
  const errors = {}
  if (!list.some((c) => c.approved)) errors.set = 'Approve or add at least one competitor to continue.'
  return errors
}

export function validateConfig(cfg) {
  const errors = {}
  if (!cfg.categoryIds.length) errors.categories = 'Select at least one research category.'
  if (cfg.geography.id === 'custom' && !cfg.geography.custom.trim()) errors.geography = 'Describe the custom geography, for example “UK and Ireland”.'
  return errors
}

/* ---------- progress ---------- */

/*
 * Where a job is at `now`. Returns overall percent, the active stage
 * index, each stage's state (complete | active | pending) and the
 * current status message.
 */
export function jobProgress(job, context = {}, now = Date.now()) {
  if (!job) return null
  if (job.status === 'complete') {
    return {
      percent: 100,
      done: true,
      activeIndex: RESEARCH_STAGES.length,
      stages: RESEARCH_STAGES.map((s) => ({ ...s, state: 'complete' })),
      message: 'Repository prepared',
      remainingMs: 0,
    }
  }
  const elapsed = Math.max(0, now - Date.parse(job.startedAt))
  let acc = 0
  let activeIndex = RESEARCH_STAGES.length
  let within = 0
  for (let i = 0; i < RESEARCH_STAGES.length; i += 1) {
    if (elapsed < acc + RESEARCH_STAGES[i].duration) {
      activeIndex = i
      within = elapsed - acc
      break
    }
    acc += RESEARCH_STAGES[i].duration
  }
  const done = activeIndex >= RESEARCH_STAGES.length
  const stage = RESEARCH_STAGES[activeIndex]
  const messageIndex = stage ? Math.min(stage.messages.length - 1, Math.floor((within / stage.duration) * stage.messages.length)) : 0
  return {
    percent: done ? 100 : Math.min(99, Math.floor((elapsed / TOTAL_RESEARCH_MS) * 100)),
    done,
    activeIndex,
    stages: RESEARCH_STAGES.map((s, i) => ({ ...s, state: i < activeIndex ? 'complete' : i === activeIndex ? 'active' : 'pending' })),
    message: stage ? fill(stage.messages[messageIndex], context) : 'Repository prepared',
    remainingMs: Math.max(0, TOTAL_RESEARCH_MS - elapsed),
  }
}

function fill(template, { clientName = 'the client', competitorCount = 0, historyYears = 1 } = {}) {
  return template
    .replace('{client}', clientName)
    .replace('{competitors}', String(competitorCount))
    .replace('{years}', historyLabel(historyYears))
}

/* ---------- reporting periods ---------- */

/*
 * Calendar quarters covered by the history window, ending with the
 * last completed quarter before `asOf`. Fiscal calendars differ by
 * company and are flagged for confirmation.
 */
export function historicalQuarters(years, asOf) {
  const [y, m] = asOf.split('-').map(Number)
  let q = Math.ceil(m / 3) - 1
  let year = y
  if (q === 0) {
    q = 4
    year -= 1
  }
  const out = []
  for (let i = 0; i < years * 4; i += 1) {
    out.unshift(`Q${q} ${year}`)
    q -= 1
    if (q === 0) {
      q = 4
      year -= 1
    }
  }
  return out
}

/* ---------- completion summary ---------- */

/* Small deterministic variation so two demo clients do not look identical. */
function hash(text) {
  let h = 0
  for (const ch of text) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  return h
}

const SOURCES_PER_CATEGORY_YEAR = { financials: 6, 'earnings-calls': 4, strategy: 5, products: 6, competitors: 3, marketing: 5, consumer: 4, macro: 4 }

export function buildCompletionSummary({ client, competitors, config, job, asOf }) {
  const years = config.historyYears
  const categoryIds = config.categoryIds
  const variation = (hash(client.name) % 9) / 100 // 0–8 %
  const perCategory = categoryIds.map((id) => {
    const base = (SOURCES_PER_CATEGORY_YEAR[id] ?? 4) * years
    const competitorExtra = id === 'competitors' || id === 'marketing' ? competitors.length * years * 2 : 0
    return { categoryId: id, sources: Math.round((base + competitorExtra) * (1 + variation)) }
  })
  const quarters = historicalQuarters(years, asOf)

  const byType = Object.keys(COMPETITOR_TYPES).map((type) => ({
    type,
    count: competitors.filter((c) => c.classification === type).length,
  }))

  return {
    id: `sum-${job.id}`,
    jobId: job.id,
    clientId: client.id,
    illustrative: true,
    sourceCount: perCategory.reduce((sum, c) => sum + c.sources, 0),
    sourcesByCategory: perCategory,
    periods: { count: quarters.length, first: quarters[0], last: quarters[quarters.length - 1], basis: 'Calendar quarters' },
    competitors: { count: competitors.length, byType },
    completedCategoryIds: categoryIds,
    furtherResearch: furtherResearchAreas({ client, competitors, config }),
    completedAt: job.completedAt,
  }
}

/* Rule-based gaps the configuration itself reveals. */
export function furtherResearchAreas({ client, competitors, config }) {
  const areas = []
  const skipped = RESEARCH_CATEGORIES.filter((c) => !config.categoryIds.includes(c.id))
  if (skipped.length) {
    areas.push({ title: 'Categories outside scope', text: `${skipped.map((c) => c.label).join('; ')}. The matching Explore modules will stay empty.` })
  }
  if (!client.description?.trim()) {
    areas.push({ title: 'Business description', text: 'None was provided, so entity identification would rely on the website alone.' })
  }
  if (!client.headquarters?.trim()) {
    areas.push({ title: 'Headquarters', text: 'Not provided. Needed to place the company in regulatory and macro context.' })
  }
  const noSite = competitors.filter((c) => !c.website?.trim())
  if (noSite.length) {
    areas.push({ title: 'Competitor websites', text: `Missing for ${noSite.map((c) => c.name).join(', ')}. Newsroom coverage cannot be confirmed without them.` })
  }
  if (!competitors.some((c) => c.classification === 'emerging')) {
    areas.push({ title: 'Emerging competitors', text: 'None approved. Smaller or newer entrants may be missing from the competitive set.' })
  }
  if (competitors.length < 3) {
    areas.push({ title: 'Competitive set', text: `Only ${competitors.length} competitor${competitors.length === 1 ? '' : 's'} approved. Comparative findings will be thin.` })
  }
  if (config.geography.id === 'custom') {
    areas.push({ title: 'Custom geography', text: 'Source availability for the custom scope needs to be confirmed by a researcher.' })
  }
  if (config.historyYears >= 3) {
    areas.push({ title: 'Earlier periods', text: 'Transcripts and campaign coverage are typically sparser for older periods; verify depth before relying on trends.' })
  }
  areas.push({ title: 'Fiscal calendar', text: 'Periods are shown as calendar quarters. The company’s fiscal calendar must be confirmed.' })
  areas.push({ title: 'All findings', text: 'No research was performed. Every finding must come from real, cited sources before client use.' })
  return areas
}

/* ---------- demonstration repository ---------- */

/*
 * The demo client's repository: its structure, scope and status, with
 * no findings. Explore modules keep their absence states; the overview
 * shows this descriptor instead of intelligence.
 */
export function buildDemoRepository({ client, competitors, config, summary }) {
  return {
    id: `repo-${client.id}`,
    clientId: client.id,
    kind: 'demo',
    status: 'structured',
    createdAt: summary.completedAt,
    categories: RESEARCH_CATEGORIES.map((c) => ({
      id: c.id,
      label: c.label,
      modules: c.modules,
      inScope: config.categoryIds.includes(c.id),
      illustrativeSources: summary.sourcesByCategory.find((s) => s.categoryId === c.id)?.sources ?? 0,
    })),
    competitorIds: competitors.map((c) => c.id),
    findings: [],
  }
}
