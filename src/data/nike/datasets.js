/*
 * LAYER 2 — FINDINGS: structured figures (Nike workspace)
 * Tabular facts behind the charts. Every value is as reported in the
 * cited source. Currency: US$ millions unless stated. `null` means the
 * figure was not captured from a source we read.
 */

/* Six quarters of NIKE, Inc. revenue and gross margin. */
export const quarterlyRevenue = {
  title: 'NIKE, Inc. quarterly revenue',
  unit: 'US$ millions',
  rows: [
    { id: 'q1fy26', label: 'Q1 FY26', ended: '2025-08-31', revenue: 11720, change: null, grossMargin: 42.2, sourceIds: ['nke-q1fy27'] },
    { id: 'q2fy26', label: 'Q2 FY26', ended: '2025-11-30', revenue: 12427, change: null, grossMargin: 40.6, sourceIds: ['nke-q2fy27'] },
    { id: 'q3fy26', label: 'Q3 FY26', ended: '2026-02-28', revenue: 11279, change: 0, grossMargin: 40.2, sourceIds: ['nke-q3fy26'] },
    {
      id: 'q4fy26',
      label: 'Q4 FY26',
      ended: '2026-05-31',
      revenue: 10972,
      change: -1,
      grossMargin: 49.2,
      note: 'Gross margin includes ~900 bps from the expected recovery of IEEPA tariffs.',
      sourceIds: ['nke-q4fy26'],
    },
    { id: 'q1fy27', label: 'Q1 FY27', ended: '2026-08-31', revenue: 11213, change: -4, grossMargin: 42.8, sourceIds: ['nke-q1fy27'] },
    { id: 'q2fy27', label: 'Q2 FY27', ended: '2026-11-30', revenue: 11023, change: -11, grossMargin: 40.8, sourceIds: ['nke-q2fy27'] },
  ],
  footnote: 'Reported change versus prior-year quarter. Q1 and Q2 FY26 changes were not captured from the sources reviewed.',
}

/* Q2 FY27 headline figures. */
export const q2Headline = {
  period: 'Q2 FY27 · quarter ended Nov 30, 2026',
  sourceIds: ['nke-q2fy27'],
  kpis: [
    { id: 'revenue', label: 'Revenue', value: '$11.0B', delta: '−11% YoY' },
    { id: 'gm', label: 'Gross margin', value: '40.8%', delta: '+20 bps' },
    { id: 'ni', label: 'Net income', value: '$543M', delta: '−31% YoY' },
    { id: 'inv', label: 'Inventories', value: '$7.5B', delta: '−3% YoY' },
  ],
}

/* Q2 FY27 revenue by geography — reported and currency-neutral change. */
export const geographyQ2 = {
  title: 'Revenue change by geography, Q2 FY27',
  unit: '% change vs Q2 FY26',
  rows: [
    { id: 'na', label: 'North America', revenue: 5210, prior: 5633, change: -8, cn: -8 },
    { id: 'emea', label: 'EMEA', revenue: 2975, prior: 3392, change: -12, cn: -11 },
    { id: 'gc', label: 'Greater China', revenue: 1014, prior: 1423, change: -29, cn: -32 },
    { id: 'apla', label: 'APLA', revenue: 1614, prior: 1667, change: -3, cn: -3 },
    { id: 'converse', label: 'Converse (all geographies)', revenue: 218, prior: 300, change: -27, cn: -28 },
  ],
  sourceIds: ['nke-q2fy27'],
}

/* Q2 FY27 NIKE Brand revenue by brand/category. */
export const brandMixQ2 = {
  title: 'NIKE Brand revenue by category, Q2 FY27',
  unit: 'US$ millions',
  total: 10819,
  rows: [
    { id: 'nsw', label: 'NIKE Sportswear', revenue: 5444, prior: 6484, change: -16, cn: -16 },
    { id: 'perf', label: 'Performance Sports', revenue: 3696, prior: 3716, change: -1, cn: 0 },
    { id: 'jordan', label: 'Jordan Brand', revenue: 1673, prior: 1915, change: -13, cn: -13 },
  ],
  footnote: 'Category rows do not sum to the NIKE Brand total; the remainder is reported elsewhere in NIKE Brand.',
  sourceIds: ['nke-q2fy27'],
}

/* Q2 FY27 NIKE Brand revenue by channel. */
export const channelsQ2 = {
  rows: [
    { id: 'wholesale', label: 'Wholesale', revenue: 6592, change: -12 },
    { id: 'direct', label: 'NIKE Direct', revenue: 4221, change: -9 },
    { id: 'digital', label: 'NIKE Brand Digital', revenue: null, change: -13 },
    { id: 'stores', label: 'NIKE-owned stores', revenue: null, change: -4 },
  ],
  sourceIds: ['nke-q2fy27'],
}

/* Fiscal 2027 outlook (reaffirmed Dec 17, 2026). */
export const outlookFY27 = {
  rows: [
    { label: 'Revenue', value: 'Decline in the high-single-digit range' },
    { label: 'Adjusted operating margin', value: 'Approximately 6%' },
    { label: 'Adjusted diluted EPS', value: '$1.15 – $1.35', note: 'Excludes ~$0.15 of Pace restructuring expenses' },
    { label: 'Effective tax rate', value: 'Mid-20% range' },
  ],
  sourceIds: ['nke-q2fy27'],
}

/* Full Stride Ahead targets (Investor Day, Nov 17, 2026). */
export const fullStrideTargets = {
  rows: [
    { label: 'Incremental revenue', value: '$5B', note: 'FY28–FY31, on a FY27 base' },
    { label: 'Operating margin', value: '12–14%', note: 'By FY31' },
    { label: 'Adjusted EPS', value: '$3.00–3.50', note: 'By FY31' },
    { label: 'Capital return', value: '$12B', note: 'Cumulative dividends through FY31' },
  ],
  growthSplit: [
    { label: 'Performance Sports', value: '~$4B growth' },
    { label: 'Sportswear (incl. Jordan, Converse)', value: '~$1B growth' },
    { label: 'Running', value: '>$1B opportunity' },
    { label: 'ACG / Outdoor', value: '>$1B incremental' },
    { label: 'Greater China', value: 'Roughly flat FY27–FY31' },
  ],
  sourceIds: ['nke-investor-day'],
}

/*
 * Latest reported growth across the competitive set. Periods differ,
 * so each row carries its own period and basis — never compare blind.
 */
export const competitorGrowth = {
  title: 'Latest reported revenue growth',
  unit: '% change, local-currency basis where reported',
  rows: [
    { id: 'nike', label: 'Nike', change: -11, basis: 'Currency-neutral', period: 'Sep–Nov 2026 (Q2 FY27)', sourceIds: ['nke-q2fy27'] },
    { id: 'adidas', label: 'adidas', change: 7, basis: 'Currency-neutral', period: 'Jul–Sep 2026 (Q3)', sourceIds: ['adidas-q3'] },
    { id: 'puma', label: 'PUMA', change: -6.3, basis: 'Currency-adjusted', period: 'Jul–Sep 2026 (Q3)', sourceIds: ['puma-q3'] },
    { id: 'on', label: 'On', change: 17.8, basis: 'Constant currency', period: 'Jul–Sep 2026 (Q3)', sourceIds: ['on-q3'] },
    {
      id: 'new-balance',
      label: 'New Balance',
      change: 19,
      basis: 'Reported',
      period: 'Full year 2025',
      note: 'Private company; annual figure only.',
      sourceIds: ['nb-sgb'],
    },
  ],
}

/*
 * Where Nike says it is investing and pulling back — compiled only from
 * Nike's own statements; each item points at the finding that states it.
 */
export const statedPosture = {
  investing: [
    { text: 'Running: four race shoes, 10-year Chicago and 5-year Shanghai marathon extensions', findingId: 'bp-race-shoes' },
    { text: 'An end-to-end runner ecosystem (“World of Race”)', findingId: 'bp-world-of-race' },
    { text: 'ACG / outdoor: ~3,000 to 8,000 doors by FY31', findingId: 'bp-acg' },
    { text: 'Five priority sports and 23 priority countries', findingId: 'bp-full-stride' },
    { text: 'Girls flag football and university NIL partnerships', findingId: 'bp-grassroots' },
  ],
  pullingBack: [
    { text: 'Sportswear: number of models cut in half', findingId: 'bp-sportswear-reset' },
    { text: 'Jordan: “right-sizing supply”', findingId: 'bp-sportswear-reset' },
    { text: 'China online: from more than 2,000 points of sale to five', findingId: 'bp-china-reset' },
    { text: 'Cost base: Pace targets ~$2.5B of run-rate savings by FY31', findingId: 'bp-pace' },
    { text: 'Demand creation expense down 10% in Q2', findingId: 'bp-margin' },
  ],
}

/*
 * Where NIKE Brand product was made in fiscal 2026 (10-K), and the U.S.
 * Section 301 rates that apply to those countries. `rate: null` means
 * we did not verify a rate for that country.
 */
export const sourcingFY26 = {
  title: 'Where NIKE Brand product is made · fiscal 2026',
  sourceIds: ['nke-10k-fy26', 'ustr-flip', 'fr-vietnam-301'],
  footwear: [
    { id: 'vietnam', label: 'Vietnam', share: 52 },
    { id: 'indonesia', label: 'Indonesia', share: 27 },
    { id: 'china', label: 'China', share: 16 },
    { id: 'other', label: 'Other', share: 5 },
  ],
  apparel: [
    { id: 'vietnam', label: 'Vietnam', share: 34 },
    { id: 'cambodia', label: 'Cambodia', share: 15 },
    { id: 'china', label: 'China', share: 12 },
    { id: 'other', label: 'Other', share: 39 },
  ],
  tariffs: [
    { id: 'vietnam', label: 'Vietnam', inForce: '12.5%', proposed: 'Up to 35% (net of existing Section 301)', findingIds: ['mx-forced-labor-301', 'mx-vietnam-excess'] },
    { id: 'china', label: 'China', inForce: '12.5%', proposed: null, findingIds: ['mx-forced-labor-301'] },
    { id: 'indonesia', label: 'Indonesia', inForce: '10%', proposed: null, findingIds: ['mx-forced-labor-301'] },
    { id: 'cambodia', label: 'Cambodia', inForce: null, proposed: null, findingIds: [] },
  ],
  footnote:
    'Shares from Nike’s FY26 10-K; “Other” is the remainder. Rates are the July 24, 2026 forced-labor Section 301 tariffs on top of MFN duty; annex exemptions not reviewed line by line. Cambodia’s rate was not verified.',
}
