/*
 * Hindsight intelligence schema
 * ------------------------------------------------------------
 * Intelligence is held in three distinct layers so observed
 * evidence is never confused with interpretation:
 *
 *   1. SOURCE      — the original material (filing, release, article).
 *   2. FINDING     — a factual development extracted from sources.
 *   3. INTERPRETATION — why it matters, implications, questions,
 *                    opportunities. Always labelled with its basis.
 *
 * Today each layer is hand-curated mock data. Later, ingestion can
 * write Sources, extraction can write Findings, and an analysis step
 * can write Interpretations — the shapes below stay the same, so the
 * frontend does not need to be rebuilt.
 *
 * @typedef {Object} Source
 * @property {string} id
 * @property {string} title            Title as published
 * @property {string} publisher
 * @property {string} url
 * @property {SourceType} type
 * @property {string[]} topics
 * @property {string|null} publishedAt ISO date, or null if not captured
 * @property {string} retrievedAt      ISO date the source was read
 * @property {string} excerpt          Short excerpt or description
 * @property {Verification} verification
 * @property {Access} access
 *
 * @typedef {Object} Finding
 * @property {string} id
 * @property {string} clientId
 * @property {string} module           Module id from the registry
 * @property {string} section          Section id within the module
 * @property {string} category
 * @property {string} [subcategory]
 * @property {string} subject          Entity the finding is about (e.g. "nike", "adidas")
 * @property {string} headline         Plain factual headline
 * @property {string} observation      What happened — no interpretation
 * @property {string|null} date        ISO date of the development
 * @property {string} [period]         Reporting period the data covers (e.g. "Q2 FY27")
 * @property {string[]} sourceIds
 * @property {Confidence} confidence
 * @property {EvidenceStatus} evidence
 * @property {ActivityType} [activityType]  Competitor activity only
 * @property {Object} [data]           Structured figures, if any
 *
 * @typedef {Object} Interpretation
 * @property {string} id
 * @property {string} clientId
 * @property {string[]} findingIds     The evidence it rests on
 * @property {string} [whyItMatters]
 * @property {string} [forClient]      Implication for the client
 * @property {string} [forCategory]    Implication for competitors or the category
 * @property {string[]} [questions]
 * @property {string[]} [opportunities] Potential opportunities for the agency
 * @property {InterpretationBasis} basis
 *
 * Macro findings (module 04) add:
 * @property {'direct'|'contextual'} [impact]      Direct effect on Nike, or category context
 * @property {'immediate'|'structural'} [horizon]  Development now, or longer-term shift
 *
 * @typedef {Object} Relationship  Cross-module link between two findings
 * @property {string} id
 * @property {string} from            Finding id
 * @property {string} to              Finding id
 * @property {RelationType} type
 * @property {string} rationale       Why the link is defensible (interpretation)
 *
 * Synthesis (modules 05–07, nike/synthesis.js) — interpretation that
 * rests on finding ids: signals, SWOT points, tensions, opportunities.
 */

export const SOURCE_TYPES = {
  filing: 'Regulatory filing',
  'company-release': 'Company release',
  transcript: 'Company transcript',
  news: 'News',
  'trade-press': 'Trade press',
  research: 'Research',
  aggregator: 'Aggregator',
  government: 'Government notice',
  legal: 'Legal analysis',
  reference: 'Reference',
}

export const VERIFICATION = {
  primary: 'Primary source',
  secondary: 'Secondary report',
}

/* Whether the link could be read when the source was retrieved. */
export const ACCESS = {
  open: 'Open',
  partial: 'Partly paywalled',
}

export const CONFIDENCE = ['high', 'medium', 'low']

/* Module 04 — how a macro development touches the client. */
export const IMPACT = {
  direct: 'Direct impact on Nike',
  contextual: 'Category context',
}

export const HORIZON = {
  immediate: 'Immediate development',
  structural: 'Longer-term structural shift',
}

/* Cross-module relationships between findings. */
export const RELATION_TYPES = {
  explains: 'Helps explain',
  compounds: 'Compounds',
  corroborates: 'Corroborates',
  contrasts: 'Complicates',
  contextualizes: 'Puts in context',
}

/* Module 05 — signal time horizon. */
export const SIGNAL_HORIZON = {
  near: 'Near-term · next 6 months',
  medium: 'Medium-term · 6–24 months',
  long: 'Longer-term · 2+ years',
}

/* Module 05 — selection criteria, scored by judgement (illustrative). */
export const SIGNAL_CRITERIA = {
  significance: 'Strategic significance to Nike',
  evidence: 'Strength of evidence',
  acceleration: 'Evidence of acceleration',
  disruption: 'Challenges an assumption',
  breadth: 'Spans intelligence areas',
}

/* Module 06 — direction of a SWOT point. */
export const TREND = {
  improving: 'Improving',
  deteriorating: 'Deteriorating',
  stable: 'Stable',
  unclear: 'Trend not established',
}

/* Module 07 — agency opportunity categories and basis. */
export const OPPORTUNITY_CATEGORIES = {
  'brief-in': { label: 'Brief in', description: 'Inform work already underway or an existing brief' },
  recommend: { label: 'Proactively recommend', description: 'Bring to Nike before the client asks' },
  radar: { label: 'Keep on the radar', description: 'Monitor before recommending action' },
}

export const OPPORTUNITY_BASIS = {
  evidence: 'Evidence-backed opportunity',
  hypothesis: 'Strategic hypothesis · illustrative',
}

/*
 * Evidence status for a finding:
 *   verified-primary   — read in the company's own release or filing
 *   verified-secondary — read in reputable secondary coverage only
 *   reported           — mentioned in a source we read, not independently confirmed
 */
export const EVIDENCE_STATUS = {
  'verified-primary': 'Verified · primary',
  'verified-secondary': 'Verified · secondary',
  reported: 'Reported · not confirmed',
}

export const ACTIVITY_TYPES = {
  campaign: 'Campaign',
  product: 'Product & innovation',
  partnership: 'Sponsorship & partnership',
  athlete: 'Athlete',
  business: 'Business & market',
  activation: 'Activation & experience',
  retail: 'Retail & distribution',
}

/* All interpretations in this prototype are written by hand to illustrate the product. */
export const INTERPRETATION_BASIS = {
  illustrative: 'Interpretation · illustrative',
}
