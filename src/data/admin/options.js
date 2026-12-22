/*
 * Onboarding and research vocabularies. Shared by the wizard, the
 * research simulation and the admin dashboard. Client-agnostic.
 */

/* Research categories, with the Explore modules each one feeds. */
export const RESEARCH_CATEGORIES = [
  { id: 'financials', label: 'Financial performance & earnings', description: 'Revenue, profitability, guidance and reported KPIs', modules: ['business-pulse'] },
  { id: 'earnings-calls', label: 'Earnings calls & leadership commentary', description: 'Call transcripts, management statements and leadership changes', modules: ['business-pulse'] },
  { id: 'strategy', label: 'Business strategy & corporate developments', description: 'Strategic priorities, investments, partnerships and restructuring', modules: ['business-pulse', 'strategic-swot'] },
  { id: 'products', label: 'Products, innovation & launches', description: 'Launches, technology and product pipeline', modules: ['business-pulse', 'competitive-intelligence'] },
  { id: 'competitors', label: 'Competitor performance & activity', description: 'Competitor results, moves, athletes and partnerships', modules: ['competitive-intelligence'] },
  { id: 'marketing', label: 'Marketing campaigns & brand activity', description: 'Campaigns, creative platforms and activations', modules: ['competitive-intelligence'] },
  { id: 'consumer', label: 'Consumer & cultural intelligence', description: 'Behavior, participation, culture and sentiment', modules: ['cultural-consumer-intelligence'] },
  { id: 'macro', label: 'Macro environment & category trends', description: 'Economy, regulation, technology and structural shifts', modules: ['macro-environment'] },
]

export const HISTORICAL_OPTIONS = [
  { years: 1, label: '1 year', description: '4 quarterly periods' },
  { years: 3, label: '3 years', description: '12 quarterly periods' },
  { years: 5, label: '5 years', description: '20 quarterly periods' },
]

export const GEOGRAPHIES = [
  { id: 'global', label: 'Global' },
  { id: 'north-america', label: 'North America' },
  { id: 'europe', label: 'Europe' },
  { id: 'asia-pacific', label: 'Asia-Pacific' },
  { id: 'custom', label: 'Custom' },
]

export const COMPETITOR_TYPES = {
  direct: { label: 'Direct', description: 'Competes for the same customers with similar products' },
  adjacent: { label: 'Adjacent', description: 'Overlaps in part of the market or customer need' },
  emerging: { label: 'Emerging', description: 'Smaller or newer, gaining relevance' },
}

/* Industries offered in onboarding. `other` has no suggested competitors. */
export const INDUSTRIES = [
  { id: 'athletic', label: 'Athletic footwear & apparel' },
  { id: 'beverages', label: 'Beverages' },
  { id: 'consumer-electronics', label: 'Consumer electronics' },
  { id: 'automotive', label: 'Automotive' },
  { id: 'quick-service', label: 'Quick-service restaurants' },
  { id: 'beauty', label: 'Beauty & personal care' },
  { id: 'banking', label: 'Banking & financial services' },
  { id: 'telecom', label: 'Telecommunications' },
  { id: 'other', label: 'Other' },
]

/*
 * The nine simulated research stages. `duration` is in milliseconds;
 * the whole run takes about 20 seconds. Messages rotate within a stage.
 * `{client}`, `{competitors}` and `{years}` are filled in at runtime.
 */
export const RESEARCH_STAGES = [
  { id: 'entity', label: 'Company entity identification', duration: 1800, messages: ['Resolving {client} as a legal entity', 'Matching official website and headquarters', 'Confirming brands and subsidiaries'] },
  { id: 'competitors', label: 'Competitor mapping', duration: 2000, messages: ['Registering {competitors} approved competitors', 'Linking competitor entities and websites', 'Setting competitor classifications'] },
  { id: 'financials', label: 'Historical financial collection', duration: 2600, messages: ['Locating filings and results releases', 'Structuring {years} of reporting periods', 'Normalizing currency and fiscal calendars'] },
  { id: 'earnings', label: 'Earnings & leadership research', duration: 2400, messages: ['Indexing earnings call transcripts', 'Extracting leadership commentary', 'Logging leadership appointments'] },
  { id: 'business', label: 'Business development research', duration: 2200, messages: ['Scanning corporate announcements', 'Grouping strategic priorities', 'Recording partnerships and investments'] },
  { id: 'competitive', label: 'Competitor activity & campaign research', duration: 2600, messages: ['Reviewing competitor newsrooms', 'Cataloguing campaigns and launches', 'Dating activity for period status'] },
  { id: 'context', label: 'Consumer, cultural & macro research', duration: 2400, messages: ['Gathering consumer and participation research', 'Reviewing category and cultural coverage', 'Assessing macro and regulatory developments'] },
  { id: 'validation', label: 'Source organization & validation', duration: 2000, messages: ['De-duplicating sources', 'Separating primary and secondary sources', 'Flagging items that need confirmation'] },
  { id: 'repository', label: 'Initial repository preparation', duration: 1600, messages: ['Creating the client repository', 'Linking sources to research categories', 'Preparing the Explore workspace'] },
]

export const TOTAL_RESEARCH_MS = RESEARCH_STAGES.reduce((sum, s) => sum + s.duration, 0)
