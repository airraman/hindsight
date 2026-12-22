/*
 * Onboarding draft — the wizard's working state, kept apart from
 * client records until research is initiated. Persisted with the
 * admin store so it survives moving between steps and pages.
 */
import { RESEARCH_CATEGORIES } from './options'
import { suggestCompetitors } from './competitorSuggestions'

export const WIZARD_STEPS = [
  { id: 'profile', label: 'Company profile' },
  { id: 'competitors', label: 'Competitive landscape' },
  { id: 'research', label: 'Research configuration' },
  { id: 'review', label: 'Review' },
]

export function emptyDraft() {
  return {
    step: 0,
    reached: 0,
    profile: { name: '', website: '', headquarters: '', industryId: '', description: '' },
    discovery: { status: 'idle', key: null },
    competitors: [],
    config: {
      historyYears: 1,
      categoryIds: RESEARCH_CATEGORIES.map((c) => c.id),
      geography: { id: 'global', custom: '' },
    },
  }
}

let seq = 0
export const localId = () => `c${Date.now().toString(36)}${(seq++).toString(36)}`

/* Discovery is keyed on the inputs it depends on, so a changed profile can re-run it. */
export const discoveryKey = (profile) => `${profile.industryId}|${profile.name.trim().toLowerCase()}`

export function discoverCompetitors(profile) {
  return suggestCompetitors(profile.industryId, profile.name).map((s) => ({
    id: localId(),
    ...s,
    origin: 'suggested',
    approved: false,
  }))
}
