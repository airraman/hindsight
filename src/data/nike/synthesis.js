/*
 * SYNTHESIS (Nike workspace) — modules 04–07
 * Interpretation that sits on top of findings from every module:
 * macro implications, the three priority signals, the SWOT, and agency
 * opportunities. Nothing here is a fact; each item lists the finding
 * ids it rests on, and the UI labels it with its basis.
 */

const i = (id, findingIds, fields) => ({ id, clientId: 'nike', basis: 'illustrative', findingIds, ...fields })

/* ---------- 04 Macro: implications per section ---------- */
export const macroInterpretations = [
  i('int-mx-economic', ['mx-athletic-marketplace', 'mx-china-demand', 'cc-promo', 'mx-currency'], {
    scope: 'macro-environment',
    section: 'economic',
    whyItMatters:
      'Nike’s two largest pressures are demand, not currency: a promotional U.S. footwear market and a Chinese consumer still spending on services over goods.',
    forClient:
      'Full-price ambition meets a market that rewards deals. China’s “roughly flat” FY27–FY31 expectation looks consistent with the macro backdrop rather than conservative.',
    questions: ['Which products can hold full price in a market that DICK’S still calls “challenging” for athletic footwear?'],
  }),
  i('int-mx-technology', ['mx-agentic-commerce', 'mx-robotic-manufacturing', 'cc-innovation'], {
    scope: 'macro-environment',
    section: 'technology',
    whyItMatters:
      'Technology is changing two ends of the chain: where people discover and buy (AI assistants) and how fast uppers can be made close to demand (robotics).',
    forClient:
      'Nike moved early on conversational commerce while keeping the customer relationship. Robot-made product is, so far, a rival’s story, and a small-volume one.',
    questions: ['How does a Nike product story survive being summarized by an AI assistant?'],
  }),
  i('int-mx-regulatory', ['mx-sourcing-concentration', 'mx-forced-labor-301', 'mx-vietnam-excess', 'mx-ieepa-ruling', 'mx-eu-destruction', 'mx-eu-forced-labour'], {
    scope: 'macro-environment',
    section: 'regulatory',
    whyItMatters:
      'Trade policy has shifted from emergency tariffs to Section 301 actions aimed at the countries where Nike makes most of its product. The courts removed one tariff regime; another has been built in its place.',
    forClient:
      'Vietnam is the single largest exposure. The January 25 hearing and the final determination are the dates that matter for FY28 pricing and margin.',
    questions: ['If Vietnam duties rise, does Nike absorb, reprice or re-source, and what would each mean for the brand’s value story?'],
  }),
  i('int-mx-structural', ['mx-participation', 'mx-retail-consolidation', 'cc-lifestyle', 'cc-running-growth'], {
    scope: 'macro-environment',
    section: 'structural',
    whyItMatters:
      'More people are active, but most are not active enough; demand is shifting from lifestyle sneakers to performance categories; and U.S. athletic retail is consolidating.',
    forClient:
      'Category growth is coming from participation and performance, which favors Nike’s sport-led reset, but the doors it sells through are fewer and more powerful.',
    questions: ['What does Nike offer the 68% of Americans who are not yet active enough?'],
  }),
]

/* ---------- 05 Signal radar: exactly three priority signals ---------- */
export const signals = [
  {
    id: 'sig-everyday-running',
    rank: 1,
    title: 'Running is deciding the category, and Nike is being out-chosen by everyday runners',
    observed:
      'Running is about 60% of U.S. footwear growth and runners are trading up. adidas joined Strava’s top three running brands and the Adizero Evo SL is the second most-logged shoe. adidas and On are growing; Nike’s Performance Sports is flat.',
    observedFindingIds: ['cc-running-growth', 'cc-trading-up', 'cc-strava-shoes', 'ci-adidas-q3', 'ci-on-q3', 'bp-mix'],
    hypothesis:
      'Credibility in running is being won at the everyday, club-and-5K level, and that credibility is what lets rivals charge premium prices. Nike’s investment is weighted toward race day.',
    whyNow:
      'Nike’s new race shoes arrive January and February, and Strava’s report and CNBC’s Circana data both landed this month: the brand’s running story is about to be judged against fresh evidence.',
    implication:
      'Running is Nike’s stated billion-dollar growth opportunity. If everyday credibility stays with rivals, race-day wins may not convert into the volume Full Stride Ahead needs.',
    inflection:
      'If the trend accelerates, the default “first serious running shoe” could stop being a Nike, reshaping where premium running dollars go for years.',
    watchFor: {
      strengthen: ['Nike loses further share of running growth in Circana data', 'adidas or On gain again in Strava’s next report'],
      weaken: ['Apex or Swooshfly reach everyday runners, not only racers', 'Nike Run Club and World of Race show measurable club growth'],
    },
    horizon: 'near',
    confidence: 'medium',
    criteria: { significance: 3, evidence: 3, acceleration: 2, disruption: 3, breadth: 3 },
    findingIds: ['cc-running-growth', 'cc-trading-up', 'cc-strava-shoes', 'ci-adidas-q3', 'ci-on-q3', 'bp-mix', 'bp-race-shoes', 'bp-acg'],
  },
  {
    id: 'sig-sourcing-exposure',
    rank: 2,
    title: 'Where Nike makes its shoes has become a trade-policy exposure',
    observed:
      'Vietnam made about 52% of NIKE Brand footwear in fiscal 2026. Since July 24, Vietnam and China goods carry new 12.5% Section 301 tariffs and Indonesia 10%. USTR now proposes up to 35% on all goods of Vietnam, with a hearing on January 25, 2027.',
    observedFindingIds: ['mx-sourcing-concentration', 'mx-forced-labor-301', 'mx-vietnam-excess', 'mx-ieepa-ruling'],
    hypothesis:
      'The tariff tailwind behind recent margin gains (IEEPA refunds, lower North America tariffs) is being replaced by a structural, country-specific regime aimed at Nike’s main sourcing base.',
    whyNow:
      'Comments are due January 5 and the hearing is January 25. Rates decided in early 2027 would land on FY28 product being costed now.',
    implication:
      'Margin, pricing and possibly sourcing mix all move with the outcome. A price rise would hit the same promotional market Nike is trying to lift to full price.',
    inflection:
      'A final rate near 35% on footwear would change the economics of the category’s main production base for every brand, not only Nike.',
    watchFor: {
      strengthen: ['Final determination keeps footwear in scope at a high rate', 'Nike or peers cite tariffs in FY28 guidance'],
      weaken: ['Vietnam reaches an Agreement on Reciprocal Trade (proposed 20% alternative)', 'Footwear lines appear in the exemption annex'],
    },
    horizon: 'near',
    confidence: 'medium',
    criteria: { significance: 3, evidence: 3, acceleration: 3, disruption: 2, breadth: 2 },
    findingIds: ['mx-sourcing-concentration', 'mx-forced-labor-301', 'mx-vietnam-excess', 'mx-ieepa-ruling', 'bp-tariffs', 'bp-margin'],
  },
  {
    id: 'sig-social-longevity',
    rank: 3,
    title: 'Exercise is turning social and longevity-led, and brands are competing to host it',
    observed:
      'New Strava clubs rose 50%; strength became Strava’s third most popular activity, with 62% of Gen Z strength trainers citing long-term health. A record 250 million Americans were active in 2025, but only 32% meet activity guidelines. PUMA cites HYROX-related product growth; Nike is expanding World of Race.',
    observedFindingIds: ['cc-clubs', 'cc-strength', 'mx-participation', 'ci-puma-q3', 'bp-world-of-race'],
    hypothesis:
      'The reason people train is moving from performance and appearance toward health and belonging. The brand that hosts the community, not only sells the kit, earns the habit.',
    whyNow:
      'The strength and club data are fresh (December), rivals are already moving on HYROX and community, and Nike’s training category is one of its five priority sports.',
    implication:
      'Nike has the infrastructure (Nike Run Club, World of Race, training as a priority sport) but its current story leads with elite performance. The motivation shift is a chance to widen who Nike speaks to.',
    inflection:
      'If longevity becomes the dominant reason to train, “performance” brands will be judged on everyday wellbeing outcomes, not podiums.',
    watchFor: {
      strengthen: ['Strength and club growth repeat in 2027 data', 'Competitors launch longevity-framed lines or communities'],
      weaken: ['Club growth stalls after the initial surge', 'HYROX participation plateaus'],
    },
    horizon: 'medium',
    confidence: 'medium',
    criteria: { significance: 2, evidence: 2, acceleration: 3, disruption: 2, breadth: 3 },
    findingIds: ['cc-clubs', 'cc-strength', 'cc-genz-pr', 'mx-participation', 'ci-puma-q3', 'bp-world-of-race', 'bp-full-stride'],
  },
]

/* Considered for the radar but not selected — with the reason. */
export const signalsConsidered = [
  { title: 'Distribution is being rebuilt around fewer, owned and AI-mediated doors', findingIds: ['bp-china-reset', 'mx-agentic-commerce', 'mx-retail-consolidation'], reason: 'Strong evidence, but mostly Nike’s own stated choices rather than an emerging external shift.' },
  { title: 'Women’s sport audiences at record levels', findingIds: ['cc-women', 'cc-flag', 'ci-on-holmberg'], reason: 'Important and well evidenced, but established rather than newly accelerating; kept as a SWOT opportunity.' },
  { title: 'China consumer weakness', findingIds: ['mx-china-demand', 'bp-geo'], reason: 'Already reflected in Nike’s guidance; no new inflection this period.' },
]

/* ---------- 06 Strategic SWOT ---------- */
const p = (id, statement, significance, findingIds, trend, basis = 'evidence') => ({ id, statement, significance, findingIds, trend, basis })

export const swot = {
  strengths: [
    p('s-performance', 'Performance Sports held flat while Sportswear fell 16%', 'The sport-led core is stable enough to rebuild around; the decline is concentrated where Nike chose to cut.', ['bp-mix', 'bp-sportswear-reset'], 'stable'),
    p('s-margin', 'Margin held despite discounting, and inventory is lower', 'Gross margin rose 20 bps to 40.8% and inventories fell 3%: the reset is not being bought with markdowns.', ['bp-margin', 'bp-q2-results'], 'improving'),
    p('s-race-assets', 'Unmatched race-day assets: four race shoes and long marathon deals', 'Chicago (10 years) and Shanghai (5 years) give Nike the biggest stages in running.', ['bp-race-shoes', 'bp-world-of-race'], 'improving'),
    p('s-cultural-reach', 'Still commands the biggest cultural moments', 'The World Cup film drew football and entertainment stars into one Nike story.', ['ci-nike-rts', 'cc-football-ent'], 'stable'),
  ],
  weaknesses: [
    p('w-lifestyle', 'Sportswear and Jordan are shrinking', 'Sportswear (−16%) and Jordan (−13%) are about two-thirds of NIKE Brand revenue; their reset drives the overall decline.', ['bp-mix', 'bp-sportswear-reset'], 'deteriorating'),
    p('w-china', 'Greater China is the steepest decline', 'Revenue fell 29%; Nike itself expects the region to be roughly flat through FY31.', ['bp-geo', 'bp-china-reset'], 'deteriorating'),
    p('w-everyday-running', 'Not the everyday runner’s most-chosen shoe', 'On Strava, ASICS and adidas own the two most-logged models even though Nike remains a top-three brand.', ['cc-strava-shoes'], 'unclear'),
    p('w-sourcing', 'Sourcing is concentrated in one country', 'Vietnam makes about half of Nike’s footwear, which turns country-level trade action into a company-level risk.', ['mx-sourcing-concentration'], 'stable'),
  ],
  opportunities: [
    p('o-running', 'Running is the category’s growth engine, and runners are trading up', 'About 60% of U.S. footwear growth, with $150+ shoes gaining share: the most valuable place to win.', ['cc-running-growth', 'cc-trading-up'], 'improving'),
    p('o-community', 'Training is going social and longevity-led', 'Clubs +50%, strength now No. 3 on Strava, and 68% of Americans not yet active enough.', ['cc-clubs', 'cc-strength', 'mx-participation'], 'improving'),
    p('o-women', 'Women’s sport audiences are at record levels', '122.5M U.S. fans and record viewing, with the 2027 Women’s World Cup ahead.', ['cc-women', 'cc-flag'], 'improving'),
    p('o-ai-commerce', 'Conversational commerce, on Nike’s terms', 'Nike already sells inside Gemini while keeping the customer relationship. Whether this becomes a meaningful channel is not yet evidenced.', ['mx-agentic-commerce'], 'unclear', 'extends'),
  ],
  threats: [
    p('t-tariffs', 'Escalating tariffs on Vietnam', 'A new 12.5% duty is in force and up to 35% is proposed on the country that makes about half of Nike’s footwear.', ['mx-forced-labor-301', 'mx-vietnam-excess', 'mx-sourcing-concentration'], 'deteriorating'),
    p('t-rivals-running', 'Rivals are converting running credibility into growth', 'adidas (+7%) and On (+17.8%) are growing on running and premium culture while Nike resets.', ['ci-adidas-q3', 'ci-on-q3', 'cc-strava-shoes'], 'deteriorating'),
    p('t-promo', 'A promotional, cautious market', 'Nike expects a promotional marketplace; DICK’S calls athletic footwear “challenging.”', ['cc-promo', 'mx-athletic-marketplace'], 'stable'),
    p('t-china-demand', 'China’s consumer is spending on services, not goods', 'Goods retail sales grew 0.8% in January–November, limiting the upside from Nike’s China reset.', ['mx-china-demand'], 'stable'),
  ],
}

/* Tensions — where findings pull against each other. */
export const swotTensions = [
  {
    id: 'ten-full-price',
    title: 'Full price in a promotional market',
    pointIds: ['s-margin', 't-promo'],
    description:
      'Nike is defending margin and cutting supply to sell more at full price, while Nike itself expects a promotional market and a major U.S. athletic retailer calls footwear “challenging.”',
  },
  {
    id: 'ten-race-vs-everyday',
    title: 'Race-day investment, everyday-runner demand',
    pointIds: ['s-race-assets', 'w-everyday-running', 'o-running'],
    description:
      'Nike’s running investment is concentrated in race shoes and marathons, but the growth and premium spending are coming from everyday runners choosing rival models.',
  },
  {
    id: 'ten-shrink-to-grow',
    title: 'Shrinking now, $5B of growth promised',
    pointIds: ['w-lifestyle', 's-performance'],
    description:
      'FY27 revenue is guided down high single digits while Full Stride Ahead targets $5B of incremental revenue by FY31, with fiscal 2029 named as the turning point.',
    findingIds: ['bp-outlook', 'bp-full-stride'],
  },
]

export const swotTakeaways = {
  tension: { label: 'Most important tension', tensionId: 'ten-race-vs-everyday', text: 'Nike is investing in race day while growth and credibility are being decided by everyday runners.' },
  opportunity: { label: 'Most significant opportunity', pointIds: ['o-running', 'o-community'], text: 'Win the everyday runner through community and training, where participation and premium spending are both rising.' },
  risk: { label: 'Most consequential risk to monitor', pointIds: ['t-tariffs'], text: 'A Vietnam tariff of up to 35% on the country that makes about half of Nike’s footwear, decided in early 2027.' },
}

/* ---------- 07 Agency opportunities ---------- */
const o = (id, category, fields) => ({ id, category, clientId: 'nike', ...fields })

export const opportunities = [
  o('ao-race-shoe-story', 'brief-in', {
    headline: 'Make the new race-shoe pipeline legible to everyday runners',
    trigger: { text: 'Apex arrives in January and Swooshfly in February, as runners trade up to $150+ shoes.', findingIds: ['bp-race-shoes'] },
    findingIds: ['bp-race-shoes', 'cc-trading-up', 'cc-innovation', 'cc-strava-shoes'],
    rationale:
      'Runners will pay more when the innovation is clear. Four race shoes in a year risk blurring into each other unless each has one claim a non-expert can repeat.',
    response: 'An innovation storytelling system for the four shoes: one claim per shoe, proven in everyday runs, carried through launch, retail and Nike Run Club.',
    capabilities: ['Brand strategy', 'Product storytelling', 'Retail & CRM content'],
    timing: 'Immediate — January and February launches.',
    horizon: 'immediate',
    confidence: 'medium',
    basis: 'evidence',
    signalIds: ['sig-everyday-running'],
    swotIds: ['s-race-assets', 'o-running', 'w-everyday-running'],
  }),
  o('ao-clubs', 'brief-in', {
    headline: 'Take World of Race into the clubs runners already belong to',
    trigger: { text: 'New Strava clubs rose 50% as Nike expanded its World of Race ecosystem.', findingIds: ['cc-clubs', 'bp-world-of-race'] },
    findingIds: ['cc-clubs', 'bp-world-of-race', 'cc-genz-pr', 'mx-participation'],
    rationale:
      'Habits and loyalty are forming in clubs. Nike has the infrastructure (Nike Run Club, race partnerships) but it is built around Nike’s own events.',
    response: 'A club partnership program that gives independent run clubs access, coaching and race-weekend moments, measured in club adoption, not impressions.',
    capabilities: ['Experience design', 'Community & social', 'Partnership strategy'],
    timing: 'Immediate — fits existing World of Race and race-season planning.',
    horizon: 'immediate',
    confidence: 'medium',
    basis: 'evidence',
    signalIds: ['sig-social-longevity', 'sig-everyday-running'],
    swotIds: ['o-community', 's-race-assets'],
  }),
  o('ao-first-5k', 'recommend', {
    headline: 'Propose an everyday-runner platform built around the first 5K PR',
    trigger: { text: 'Gen Z set more personal bests than any generation, especially at 5K and 10K, while adidas wins everyday shoe choice.', findingIds: ['cc-genz-pr', 'cc-strava-shoes'] },
    findingIds: ['cc-genz-pr', 'cc-strava-shoes', 'ci-adidas-ekiden', 'cc-running-growth'],
    rationale:
      'The everyday runner is where growth and credibility sit, and young runners measure progress in shorter-distance PRs, not marathons.',
    response: 'A proactive recommendation for a platform that celebrates first and fastest 5Ks, connecting product, Nike Run Club and local clubs.',
    capabilities: ['Brand platform', 'Creative', 'Social & content', 'CRM'],
    timing: 'Before spring 2027 running season.',
    horizon: 'immediate',
    confidence: 'medium',
    basis: 'hypothesis',
    signalIds: ['sig-everyday-running'],
    swotIds: ['o-running', 'w-everyday-running', 't-rivals-running'],
  }),
  o('ao-women-2027', 'recommend', {
    headline: 'Build one ownable point of view for women athletes ahead of 2027',
    trigger: { text: 'Women’s sport viewing is on record pace and Nike is adding girls flag football and preparing for the 2027 Women’s World Cup.', findingIds: ['cc-women', 'cc-flag'] },
    findingIds: ['cc-women', 'cc-flag', 'ci-on-holmberg'],
    rationale:
      'Nike has assets in place but they read as separate initiatives. Rivals such as On are co-creating women’s football product.',
    response: 'A strategic point of view that links flag football, NIKE Skims and the Women’s World Cup into a single promise, then a moment plan around the tournament.',
    capabilities: ['Brand strategy', 'Sports & entertainment', 'Media planning'],
    timing: 'Medium-term — planning window for the 2027 Women’s World Cup.',
    horizon: 'longer-term',
    confidence: 'medium',
    basis: 'evidence',
    signalIds: [],
    swotIds: ['o-women'],
  }),
  o('ao-conversational', 'recommend', {
    headline: 'Design product stories that survive inside AI shopping assistants',
    trigger: { text: 'Nike now sells inside Gemini and AI Mode, while its own digital revenue fell 13% in Q2.', findingIds: ['mx-agentic-commerce', 'bp-channels'] },
    findingIds: ['mx-agentic-commerce', 'bp-channels', 'cc-innovation'],
    rationale:
      'If discovery moves into assistants, the brand story has to be carried by product data and claims an AI can repeat accurately. How much volume moves there is not yet known.',
    response: 'An audit of how assistants describe Nike’s key running and football products, and a content standard for claims, proof and imagery.',
    capabilities: ['Technology & data', 'Content strategy', 'Commerce'],
    timing: 'Longer-term — exploratory pilot.',
    horizon: 'longer-term',
    confidence: 'low',
    basis: 'hypothesis',
    signalIds: [],
    swotIds: ['o-ai-commerce'],
  }),
  o('ao-tariff-value', 'radar', {
    headline: 'Prepare value messaging in case Vietnam duties raise prices',
    trigger: { text: 'USTR proposes up to 35% on goods of Vietnam; hearing January 25, 2027.', findingIds: ['mx-vietnam-excess'] },
    findingIds: ['mx-vietnam-excess', 'mx-sourcing-concentration', 'cc-promo'],
    rationale:
      'A price increase would land in a promotional market. No agency action is warranted until the rate and scope are known.',
    response: 'Monitor only. If footwear stays in scope at a high rate, be ready with a view on how to frame value without discounting.',
    capabilities: ['Brand strategy', 'Pricing communication'],
    timing: 'Watch the January 25 hearing and the final determination.',
    horizon: 'immediate',
    confidence: 'medium',
    basis: 'evidence',
    indicators: ['Final rate and footwear scope', 'Nike FY28 guidance on tariffs', 'Competitor price moves'],
    signalIds: ['sig-sourcing-exposure'],
    swotIds: ['t-tariffs', 't-promo'],
  }),
  o('ao-longevity', 'radar', {
    headline: 'Watch for a longevity and strength-training opening',
    trigger: { text: 'Strength is Strava’s third most popular activity and PUMA cites HYROX-related growth.', findingIds: ['cc-strength', 'ci-puma-q3'] },
    findingIds: ['cc-strength', 'ci-puma-q3', 'mx-participation'],
    rationale:
      'The motivation shift is real but early. Recommend only once there is evidence of where Nike wants to play in training.',
    response: 'Track the data and competitor moves; revisit if Nike names training a 2027 priority moment.',
    capabilities: ['Cultural insight', 'Brand strategy'],
    timing: 'Revisit with 2027 participation data.',
    horizon: 'longer-term',
    confidence: 'low',
    basis: 'hypothesis',
    indicators: ['Strength and HYROX growth in 2027 data', 'Competitor longevity-framed launches', 'Nike training announcements'],
    signalIds: ['sig-social-longevity'],
    swotIds: ['o-community'],
  }),
]

/* Developments reviewed that do not call for an agency response. */
export const noResponseNeeded = [
  { findingId: 'mx-eu-destruction', reason: 'An operations and compliance matter; nothing for the agency to brief.' },
  { findingId: 'mx-currency', reason: 'Small effect this quarter; no communications implication.' },
  { findingId: 'mx-china-demand', reason: 'Already reflected in Nike’s China guidance and reset.' },
]

/* Executive summaries for modules 04–07. */
export const synthesisSummaries = {
  'macro-environment': {
    findingIds: ['mx-sourcing-concentration', 'mx-vietnam-excess', 'mx-athletic-marketplace', 'mx-china-demand'],
    takeaways: [
      'Trade policy is the largest direct exposure: Vietnam makes about half of Nike’s footwear and faces a 12.5% tariff now and up to 35% proposed.',
      'Demand is the main economic pressure: a promotional U.S. footwear market and a China consumer favoring services over goods.',
      'Structurally, participation is rising while lifestyle sneakers cool and U.S. athletic retail consolidates.',
    ],
  },
  'signal-radar': {
    findingIds: ['cc-running-growth', 'mx-vietnam-excess', 'cc-clubs'],
    takeaways: [
      'Running is deciding the category, and Nike is being out-chosen by everyday runners.',
      'Where Nike makes its shoes has become a trade-policy exposure.',
      'Exercise is turning social and longevity-led, and brands are competing to host it.',
    ],
  },
  'strategic-swot': {
    findingIds: ['bp-mix', 'cc-strava-shoes', 'cc-running-growth', 'mx-vietnam-excess'],
    takeaways: [
      'Nike’s core performance business is stable, and margin is holding through the reset.',
      'The tension that matters most: race-day investment versus everyday-runner demand.',
      'The risk to monitor: Vietnam tariffs, decided in early 2027.',
    ],
  },
  'agency-opportunities': {
    findingIds: ['bp-race-shoes', 'cc-clubs', 'cc-genz-pr', 'mx-vietnam-excess'],
    takeaways: [
      'Brief in now: make the race-shoe launches legible to everyday runners, and take World of Race into the clubs.',
      'Recommend proactively: a first-5K platform and a single point of view for women athletes in 2027.',
      'Hold: tariff-driven value messaging waits for the January hearing.',
    ],
  },
}
