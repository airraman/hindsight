/*
 * Hindsight module registry
 * ------------------------------------------------------------
 * The single source of truth for the eight intelligence modules.
 * Navigation, routing, the Explore overview and module pages are
 * all generated from this file. To build a module, create its
 * component under src/modules/<slug>/ and set `component` below;
 * until then the route renders a specification placeholder.
 *
 * Content mirrors the Hindsight Updated Product Brief.
 *
 * Built modules are lazy-loaded (`component`, `summary`) so this file
 * never imports module code directly and stays free of import cycles.
 * Modules read intelligence through src/data/repository.js only.
 */
import { lazy } from 'react'
import {
  Activity,
  Briefcase,
  FileText,
  Globe,
  Grid2x2,
  LayoutGrid,
  Radar,
  Sparkles,
  Target,
} from 'lucide-react'

export const MODES = {
  explore: { id: 'explore', label: 'Explore', path: 'explore' },
  apply: { id: 'apply', label: 'Apply', path: 'apply' },
}

/* Build stages from the brief (§06). */
export const STAGES = {
  mvp: { id: 'mvp', label: 'MVP' },
  next: { id: 'next', label: 'Next' },
  later: { id: 'later', label: 'Later' },
}

export const OVERVIEW = {
  id: 'overview',
  title: 'Overview',
  icon: LayoutGrid,
}

export const EXPLORE_GROUPS = [
  {
    id: 'client-intelligence',
    number: '01',
    title: 'Client Intelligence',
    description: 'Business performance and competitive moves',
  },
  {
    id: 'context-signals',
    number: '02',
    title: 'Context + Signals',
    description: 'Consumer shifts and external forces worth watching',
  },
  {
    id: 'strategic-opportunities',
    number: '03',
    title: 'Strategic Opportunities',
    description: 'The three developments most likely to change the agency’s next move',
  },
]

export const MODULES = [
  {
    id: 'business-pulse',
    number: '01',
    mode: 'explore',
    group: 'client-intelligence',
    title: 'Business Pulse',
    icon: Activity,
    stage: 'mvp',
    detailLabel: 'Business detail',
    intro:
      'How the business is performing, where management says it is going, and who is steering it. Figures come from company filings and releases; interpretation is labelled separately.',
    component: lazy(() => import('./business-pulse/BusinessPulse')),
    summary: lazy(() => import('./business-pulse/Summary')),
    question:
      'What’s happening inside the business, where is it headed, and who is shaping its direction?',
    outputs: [
      ['Business performance', 'Revenue, profitability, growth, market share and other relevant business KPIs.'],
      ['Stock performance', 'Share price, performance over relevant periods, market capitalization and analyst sentiment for public companies.'],
      ['Forward guidance', 'Management forecasts, earnings expectations, revised outlook and stated business priorities.'],
      ['Strategic priorities', 'Major investments, initiatives, expansion plans, partnerships and stated ambitions.'],
      ['Leadership changes', 'New appointments and departures among consequential leaders, including CEO, CMO, CCO, CDO and relevant business-unit heads.'],
      ['Leadership profiles', 'Previous roles, experience, track record and publicly stated strategic philosophy; flag what an appointment may signal without presenting inference as fact.'],
    ],
    keyBehavior:
      'Flag significant leadership changes and explain why the appointment may matter to the client’s direction, marketing priorities or organizational agenda.',
  },
  {
    id: 'competitive-intelligence',
    number: '02',
    mode: 'explore',
    group: 'client-intelligence',
    title: 'Competitive Intelligence',
    icon: Target,
    stage: 'mvp',
    detailLabel: 'Competitor activity',
    intro:
      'What competitors launched, said and reported, and what their creative signals about positioning. Every competitor carries an explicit status for the selected period; an empty lane is never read as inactivity.',
    component: lazy(() => import('./competitive-intelligence/CompetitiveIntelligence')),
    summary: lazy(() => import('./competitive-intelligence/Summary')),
    question:
      'What are competitors doing, how are they competing, and how is the category changing?',
    outputs: [
      ['Competitive performance', 'Relative growth, market share, financial performance and notable changes in competitive position.'],
      ['Campaign launches', 'New campaigns, creative platforms, positioning shifts and brand activity.'],
      ['Advertising creative', 'Actual ads, TV spots, digital creative, social content and campaign assets, with links or previews where available.'],
      ['Activations & experiences', 'Experiential work, sponsorships, partnerships, events, stunts and brand activations.'],
      ['Media & marketing activity', 'Notable media investments, channel strategies and shifts in marketing approach.'],
      ['Strategic moves', 'Product launches, acquisitions, partnerships, expansion and other material business moves.'],
    ],
    keyBehavior:
      'Every competitor carries an explicit activity status for the selected period: New activity identified; No significant new activity identified; or Insufficient information available. An empty feed must never be ambiguous. Visual-first.',
  },
  {
    id: 'cultural-consumer-intelligence',
    number: '03',
    mode: 'explore',
    group: 'context-signals',
    title: 'Cultural & Consumer Intelligence',
    icon: Sparkles,
    stage: 'mvp',
    detailLabel: 'Culture feed',
    intro:
      'Shifts in how people buy, train and watch sport that bear on the client’s category, each paired with a labelled reading of why it matters, plus material worth sending to the client.',
    component: lazy(() => import('./cultural-consumer-intelligence/CulturalConsumer')),
    summary: lazy(() => import('./cultural-consumer-intelligence/Summary')),
    question:
      'What’s changing in culture and consumer behavior, and what is worth bringing to the client?',
    outputs: [
      ['Cultural moments', 'Developments across entertainment, sports, technology, lifestyle and popular culture relevant to the client and its audiences.'],
      ['Emerging trends', 'Behaviors, attitudes and interests gaining traction, distinguishing established trends, emerging signals and fleeting moments.'],
      ['Social conversation', 'Relevant discussion around the client, category, competitors and audience interests; themes and shifts, not just volume.'],
      ['Consumer tensions', 'Unmet needs, frustrations, contradictions and changing expectations that could inform strategy.'],
      ['Sentiment shifts', 'Changes in consumer perception of the client, category or competitors.'],
      ['Worth Sharing', 'Material strategists could proactively send to the client, with a suggested rationale and accompanying POV.'],
    ],
    keyBehavior:
      'Worth Sharing packages client-relevant material with what happened, why this client should care, a source/link and a suggested point of view.',
  },
  {
    id: 'macro-environment',
    number: '04',
    mode: 'explore',
    group: 'context-signals',
    title: 'Macro Environment & Disruption',
    icon: Globe,
    stage: 'next',
    detailLabel: 'Macro watch',
    intro:
      'Macro developments with a demonstrable connection to the client or its category, each tagged as a direct impact or category context, and as an immediate development or a longer-term shift.',
    component: lazy(() => import('./macro-environment/MacroEnvironment')),
    summary: lazy(() => import('./macro-environment/Summary')),
    question:
      'What external forces could affect the client’s business or change the rules of its category?',
    outputs: [
      ['Economic', 'Inflation, interest rates, consumer spending, employment, confidence and other relevant economic indicators.'],
      ['Regulatory & legal', 'Legislation, policy changes, litigation and regulatory developments.'],
      ['Technology', 'AI, automation, platforms, emerging technologies and changes to how products or services are created, marketed or delivered.'],
      ['Industry disruption', 'Changes to distribution, supply chains, business models, category economics and routes to market.'],
      ['Geopolitical', 'Trade policy, international developments and geopolitical shifts where materially relevant.'],
    ],
    keyBehavior:
      'Filter for client relevance. Prioritize developments with a plausible connection to the client’s consumers, operations, category, growth or reputation rather than a generic news feed.',
  },
  {
    id: 'signal-radar',
    number: '05',
    mode: 'explore',
    group: 'strategic-opportunities',
    title: 'Signal & Inflection Point Radar',
    icon: Radar,
    stage: 'next',
    detailLabel: 'Top 3 signals',
    intro:
      'Exactly three priority signals drawn from across every module. Each separates what has been observed from the hypothesis it supports, and says what would strengthen or weaken it.',
    component: lazy(() => import('./signal-radar/SignalRadar')),
    summary: lazy(() => import('./signal-radar/Summary')),
    question:
      'What are the three most important developments the strategist should have on their radar?',
    outputs: [
      ['Signal', 'A plain-language description of what is happening.'],
      ['Implication', 'What this could mean for the client’s business, consumers or category.'],
      ['Why it matters now', 'Why the development deserves attention at this moment.'],
      ['Evidence & confidence', 'Supporting sources, dates and an indication of how strong the evidence is.'],
    ],
    keyBehavior:
      'A maximum of three findings, selected on relevance, evidence strength, magnitude, novelty and urgency. Explain why each finding made the top three.',
  },
  {
    id: 'strategic-swot',
    number: '06',
    mode: 'explore',
    group: 'strategic-opportunities',
    title: 'Strategic SWOT',
    icon: Grid2x2,
    stage: 'next',
    detailLabel: 'Evidence map',
    intro:
      'The client’s strategic position, synthesized from the findings in modules 01–05. Every point links to its evidence and shows its direction; the tensions between points are drawn out.',
    component: lazy(() => import('./strategic-swot/StrategicSwot')),
    summary: lazy(() => import('./strategic-swot/Summary')),
    question: 'Given the intelligence, what is the client’s current strategic position?',
    outputs: [
      ['Strengths', 'Where the business has momentum, competitive advantages, brand equity or valuable assets.'],
      ['Weaknesses', 'Where the business is underperforming, losing relevance or facing internal/structural challenges.'],
      ['Opportunities', 'Where external developments create potential for business, brand or category growth.'],
      ['Threats', 'External developments that could undermine the business, its position or its future prospects.'],
    ],
    keyBehavior:
      'A living, evidence-based synthesis. Each observation links to supporting intelligence and shows whether it is improving, deteriorating or stable.',
  },
  {
    id: 'agency-opportunities',
    number: '07',
    mode: 'explore',
    group: 'strategic-opportunities',
    title: 'Agency Opportunities',
    icon: Briefcase,
    stage: 'later',
    detailLabel: 'Action detail',
    intro:
      'A short list of opportunities for Grey, each traced from a trigger in the intelligence to a potential response. Evidence-backed opportunities are separated from strategic hypotheses.',
    component: lazy(() => import('./agency-opportunities/AgencyOpportunities')),
    summary: lazy(() => import('./agency-opportunities/Summary')),
    question:
      'Given everything we know, what should the agency brief in, recommend or keep on its radar?',
    outputs: [
      ['Brief in', 'Opportunity statement; supporting rationale; potential agency role; suggested next step; timing.'],
      ['Proactively recommend', 'Recommendation; why it matters; evidence; client conversation or action to initiate.'],
      ['Keep on the radar', 'What to monitor; why it matters; indicators that would trigger action.'],
    ],
    keyBehavior:
      'Specific to the client and traceable to the intelligence behind it. The strategist should be able to inspect and challenge the reasoning.',
  },
  {
    id: 'contextualize-brief',
    number: '08',
    mode: 'apply',
    group: null,
    title: 'Contextualize My Brief',
    icon: FileText,
    stage: 'later',
    question:
      'Given everything we know about this client’s business and environment, how should we think about the brief we’ve been given?',
    outputs: [
      ['Business context', 'What is happening in the client’s business that is relevant to the assignment?'],
      ['Strategic alignment', 'How does the brief connect to stated business priorities and current business realities?'],
      ['Market context', 'Which competitive, cultural, consumer and macro developments should inform the work?'],
      ['Relevant signals', 'Which of the three high-signal findings are relevant to this assignment?'],
      ['Missed opportunities', 'What important considerations, tensions or opportunities are absent from the brief?'],
      ['Potential challenges', 'Which assumptions may be contradicted or complicated by current intelligence?'],
      ['Strategic provocations', 'What additional questions should the strategist consider before briefing the work?'],
      ['Contextualized brief', 'An enhanced version of the original brief, with additions and sources clearly identified.'],
    ],
    keyBehavior:
      'Preserve the original assignment and intent. Hindsight enriches and contextualizes the brief; it never silently rewrites the ask.',
  },
]

export const EXPLORE_MODULES = MODULES.filter((m) => m.mode === 'explore')
export const APPLY_MODULES = MODULES.filter((m) => m.mode === 'apply')

export function getModule(id) {
  return MODULES.find((m) => m.id === id)
}

export function getGroup(id) {
  return EXPLORE_GROUPS.find((g) => g.id === id)
}

export function modulesInGroup(groupId) {
  return EXPLORE_MODULES.filter((m) => m.group === groupId)
}

/* Route helpers — keep URL construction in one place. */
export const paths = {
  explore: (clientId) => `/clients/${clientId}/explore`,
  module: (clientId, moduleId) => {
    const m = getModule(moduleId)
    return m?.mode === 'apply'
      ? `/clients/${clientId}/apply/${moduleId}`
      : `/clients/${clientId}/explore/${moduleId}`
  },
  designSystem: (clientId) => `/clients/${clientId}/design-system`,
  admin: (clientId) => `/clients/${clientId}/admin`,
  onboarding: (clientId) => `/clients/${clientId}/admin/onboarding`,
  research: (clientId, jobId) => `/clients/${clientId}/admin/research/${jobId}`,
}
