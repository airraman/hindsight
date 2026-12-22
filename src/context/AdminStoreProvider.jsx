import { useCallback, useEffect, useMemo, useReducer } from 'react'
import { emptyDraft } from '../data/admin/draft'
import { seed } from '../data/admin/seed'
import { jobEndsAt, runningJobs, workspaceClients } from '../data/admin/selectors'
import { buildCompletionSummary, buildDemoRepository, newId, normalizeWebsite, slugify, uniqueId } from '../data/admin/simulation'
import { AdminStoreContext } from './adminStoreContext'

/*
 * Admin store — client records, competitors, research configurations,
 * jobs, completion summaries, demo repositories and the onboarding
 * draft. Frontend-only: state persists to sessionStorage so a refresh
 * or a detour through other pages keeps onboarded clients for the
 * session. The tables mirror a future Supabase schema (see seed.js);
 * swapping this reducer for queries should not change its consumers.
 */

const STORAGE_KEY = 'hindsight.admin.v1'

function load() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    if (!raw) return seed
    const stored = JSON.parse(raw)
    // Built-in rows always come from the seed; onboarded rows from storage.
    const keep = (table) => [...seed[table], ...(stored[table] ?? []).filter((r) => !seed[table].some((s) => s.id === r.id))]
    return {
      clients: keep('clients'),
      competitors: keep('competitors'),
      researchConfigs: keep('researchConfigs'),
      researchJobs: keep('researchJobs'),
      researchSummaries: keep('researchSummaries'),
      repositories: keep('repositories'),
      draft: stored.draft ?? null,
    }
  } catch {
    return seed
  }
}

function reducer(state, action) {
  switch (action.type) {
    case 'draft/save':
      return { ...state, draft: action.draft }
    case 'draft/update':
      return { ...state, draft: action.update(state.draft ?? emptyDraft()) }
    case 'draft/clear':
      return { ...state, draft: null }

    case 'research/start': {
      const { client, competitors, config, job } = action
      return {
        ...state,
        clients: [...state.clients, client],
        competitors: [...state.competitors, ...competitors],
        researchConfigs: [...state.researchConfigs, config],
        researchJobs: [...state.researchJobs, job],
        draft: null,
      }
    }

    case 'research/complete': {
      const job = state.researchJobs.find((j) => j.id === action.jobId)
      if (!job || job.status === 'complete') return state // idempotent
      const done = { ...job, status: 'complete', completedAt: action.completedAt }
      const client = state.clients.find((c) => c.id === job.clientId)
      const competitors = state.competitors.filter((c) => c.clientId === job.clientId)
      const config = state.researchConfigs.find((c) => c.id === job.configId)
      const summary = buildCompletionSummary({ client, competitors, config, job: done, asOf: action.completedAt.slice(0, 10) })
      const repository = buildDemoRepository({ client, competitors, config, summary })
      return {
        ...state,
        researchJobs: state.researchJobs.map((j) => (j.id === job.id ? done : j)),
        clients: state.clients.map((c) => (c.id === client.id ? { ...c, status: 'ready' } : c)),
        researchSummaries: [...state.researchSummaries, summary],
        repositories: [...state.repositories, repository],
      }
    }

    default:
      return state
  }
}

export function AdminStoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, load)

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      /* storage unavailable: state lives for this page load only */
    }
  }, [state])

  const completeJob = useCallback((jobId) => {
    dispatch({ type: 'research/complete', jobId, completedAt: new Date().toISOString() })
  }, [])

  // Finish each running job when its simulated duration elapses, wherever the admin is.
  const running = runningJobs(state)
  const runningKey = running.map((j) => j.id).join(',')
  useEffect(() => {
    const timers = running.map((job) => setTimeout(() => completeJob(job.id), Math.max(0, jobEndsAt(job) - Date.now())))
    return () => timers.forEach(clearTimeout)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- keyed on job ids
  }, [runningKey, completeJob])

  const saveDraft = useCallback((draft) => dispatch({ type: 'draft/save', draft }), [])
  const updateDraft = useCallback((update) => dispatch({ type: 'draft/update', update }), [])
  const clearDraft = useCallback(() => dispatch({ type: 'draft/clear' }), [])

  /* Turn a finished onboarding draft into records and start a simulated job. */
  const startResearch = useCallback(
    (draft) => {
      const clientId = uniqueId(slugify(draft.profile.name), state.clients.map((c) => c.id))
      const now = new Date().toISOString()
      const client = {
        id: clientId,
        name: draft.profile.name.trim(),
        website: normalizeWebsite(draft.profile.website),
        headquarters: draft.profile.headquarters.trim(),
        industryId: draft.profile.industryId,
        description: draft.profile.description.trim(),
        status: 'researching',
        kind: 'demo',
        createdAt: now,
      }
      const competitors = draft.competitors.filter((c) => c.approved).map((c) => ({
        id: `${clientId}--${c.id}`,
        clientId,
        name: c.name.trim(),
        website: c.website.trim() ? normalizeWebsite(c.website) : '',
        description: c.description.trim(),
        classification: c.classification,
        origin: c.origin,
      }))
      const config = { id: newId('cfg'), clientId, ...draft.config }
      const job = { id: newId('job'), clientId, configId: config.id, status: 'running', simulated: true, startedAt: now, completedAt: null }
      dispatch({ type: 'research/start', client, competitors, config, job })
      return { clientId, jobId: job.id }
    },
    [state.clients],
  )

  const clients = useMemo(() => workspaceClients(state), [state])
  const value = useMemo(
    () => ({ state, clients, saveDraft, updateDraft, clearDraft, startResearch, completeJob }),
    [state, clients, saveDraft, updateDraft, clearDraft, startResearch, completeJob],
  )

  return <AdminStoreContext.Provider value={value}>{children}</AdminStoreContext.Provider>
}
