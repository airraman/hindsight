/*
 * LAYER 3 — STRATEGIC INTERPRETATION (Nike workspace)
 * Everything here is interpretation, not fact. It is written by hand
 * to illustrate how Hindsight will reason, and every item lists the
 * findings it rests on so a strategist can inspect and challenge it.
 * basis: 'illustrative' is shown wherever this content appears.
 */

const i = (id, findingIds, fields) => ({ id, clientId: 'nike', basis: 'illustrative', findingIds, ...fields })

export const interpretations = [
  /* ---------- Business Pulse ---------- */
  i('int-bp-shrink-to-grow', ['bp-q2-results', 'bp-mix', 'bp-sportswear-reset', 'bp-outlook'], {
    scope: 'business-pulse',
    whyItMatters:
      'The decline is partly chosen. Nike is cutting Sportswear and Jordan supply and models to clean up the marketplace, so falling revenue is the plan working as described, not only weak demand.',
    forClient:
      'Expect Nike to judge marketing on full-price sell-through and brand heat in fewer, bigger products — not on volume. Work that drives discount traffic now runs against the strategy.',
    questions: [
      'Which franchises is Nike protecting while it halves the Sportswear model count, and where does that leave lifestyle storytelling?',
      'How will Nike measure “quality of revenue” in marketing terms — and is the agency’s reporting set up to show it?',
    ],
  }),
  i('int-bp-running-bet', ['bp-race-shoes', 'bp-world-of-race', 'bp-full-stride', 'bp-acg'], {
    scope: 'business-pulse',
    whyItMatters:
      'Running is where Nike is adding the most visible investment: four race shoes, decade-long marathon partnerships and an end-to-end runner ecosystem. It is the proof point the turnaround story leans on.',
    forClient:
      'The brand will likely want running to carry the “return to sport” narrative well beyond race day — community, training and recovery included.',
    questions: ['Is Nike’s running story aimed at the race-day elite, or at the everyday runners driving category growth?'],
  }),
  i('int-bp-china', ['bp-geo', 'bp-china-reset'], {
    scope: 'business-pulse',
    whyItMatters:
      'Cutting online points of sale from more than 2,000 to five resets how Nike shows up in China. With revenue guided roughly flat through FY31, China becomes a brand-rebuild market rather than a growth engine.',
    forClient:
      'Fewer, owned and premium touchpoints raise the bar for content on Tmall, JD.com and Douyin — each has to carry more of the brand.',
    questions: ['What does a less promotional Nike look like on Douyin and Tmall, and who owns that content?'],
  }),
  i('int-bp-leadership', ['bp-cfo', 'bp-cco', 'bp-denton'], {
    scope: 'business-pulse',
    whyItMatters:
      'A new CFO and a new Chief Commercial Officer, both from outside Nike, joined within a month. Ewing’s remit spans Sales and Nike Direct, which suggests marketplace discipline will be run as one system. This is a reading of the appointments, not a stated plan.',
    forClient: 'Commercial and marketing calendars may tighten around fewer, full-price moments.',
    questions: ['What does Jane Ewing need from brand and creative partners in her first year?'],
  }),

  /* ---------- Competitive Intelligence ---------- */
  i('int-ci-running-credibility', ['cc-strava-shoes', 'ci-adidas-ekiden', 'ci-adidas-q3'], {
    scope: 'competitive-intelligence',
    territory: 'adidas · Performance running credibility',
    whyItMatters:
      'adidas is converting running credibility into culture: a top-three Strava brand, the Adizero Evo SL as the second most popular shoe, and community-rooted films like the ekiden work in Japan.',
    forClient: 'Nike’s race-shoe pipeline competes against a rival that is winning everyday runners, not just podiums.',
  }),
  i('int-ci-premium', ['ci-on-q3', 'ci-on-zendaya', 'ci-on-federer', 'ci-on-eth', 'ci-on-holmberg'], {
    scope: 'competitive-intelligence',
    territory: 'On · Premium performance as culture',
    whyItMatters:
      'On is building a premium, culture-led brand — Zendaya, Federer, tennis and women’s football — while growing DTC 25%. It sells performance as taste.',
    forClient: 'On competes for the same premium runner Nike needs at full price, and is extending into tennis and women’s football.',
  }),
  i('int-ci-heritage', ['ci-nb-2025', 'ci-nb-ald', 'ci-nb-bronson', 'ci-nb-miusa'], {
    scope: 'competitive-intelligence',
    territory: 'New Balance · Craft, heritage and collaboration',
    whyItMatters:
      'New Balance keeps lifestyle heat through scarcity and craft — Made in USA drops and collaborator-led models — at a time when Nike is cutting Sportswear models.',
    forClient: 'Lifestyle collaboration culture continues without Nike at the center of it.',
  }),
  i('int-ci-reset', ['ci-puma-q3', 'ci-puma-warning', 'ci-puma-purpose', 'ci-puma-cricket'], {
    scope: 'competitive-intelligence',
    territory: 'PUMA · Reset and a new purpose',
    whyItMatters:
      'PUMA is mid-reset with a weaker balance of results, but it is staking out territory Nike is not prioritizing: HYROX, cricket and motorsport, with a new brand purpose coming in 2027.',
    forClient: 'Low near-term threat in North America; watch the 2027 brand-purpose launch and ANTA’s influence.',
  }),
  i('int-ci-summary', ['ci-adidas-q3', 'ci-on-q3', 'ci-nb-2025', 'ci-puma-q3', 'bp-q2-results'], {
    scope: 'competitive-intelligence',
    whyItMatters: 'The growth in the set sits with adidas, On and New Balance. Nike and PUMA are both in deliberate resets.',
    forClient:
      'Nike’s vulnerability is everyday running and premium lifestyle, where rivals are gaining mindshare. Its differentiation is scale in sport: athletes, marathon partnerships and a full runner ecosystem no rival matches.',
    questions: [
      'Where does Nike want to win back the everyday runner: shoe, community or coaching?',
      'Should Grey track On’s move into women’s football as an early signal for Nike’s women’s strategy?',
    ],
    opportunities: [
      'Propose a running community platform that connects World of Race to everyday runners, not only race weekends.',
      'Build a quarterly creative-competitive review for Nike’s brand team, starting with adidas running and On’s culture-led work.',
    ],
  }),

  /* ---------- Cultural & Consumer (per finding) ---------- */
  i('int-cc-running-growth', ['cc-running-growth'], {
    scope: 'cultural-consumer-intelligence',
    whyItMatters: 'Running is the one part of footwear that is growing meaningfully — the category’s center of gravity.',
    forClient: 'Nike’s turnaround depends on winning the category that is actually growing, not just the race shoe.',
    questions: ['Is Nike’s share of running growth keeping pace with running’s share of the market?'],
  }),
  i('int-cc-trading-up', ['cc-trading-up'], {
    scope: 'cultural-consumer-intelligence',
    whyItMatters: 'Runners will pay more when they believe the shoe is worth it, even as discounting rises elsewhere.',
    forClient: 'Supports Nike’s full-price ambition — if the product story earns it. Innovation proof has to be legible to everyday runners.',
    questions: ['What does a $150+ Nike running shoe have to prove to a runner who already owns a Novablast?'],
  }),
  i('int-cc-promo', ['cc-promo'], {
    scope: 'cultural-consumer-intelligence',
    whyItMatters: 'Two pressures meet: shoppers expect deals in a promotional market, while Nike wants to sell more at full price.',
    forClient: 'Value has to be made visible through product and experience, not price.',
    questions: ['Where can Nike add value around the product (coaching, community, access) instead of cutting price?'],
  }),
  i('int-cc-clubs', ['cc-clubs', 'bp-world-of-race'], {
    scope: 'cultural-consumer-intelligence',
    whyItMatters: 'Exercise is becoming social. The club, not the individual, is increasingly where habits and brand loyalty form.',
    forClient: 'Nike Run Club and World of Race give Nike the infrastructure; the opportunity is to show up inside the clubs people already belong to.',
    questions: ['Is Nike building its own community, or earning a place in other people’s?'],
  }),
  i('int-cc-strength', ['cc-strength', 'bp-full-stride'], {
    scope: 'cultural-consumer-intelligence',
    whyItMatters: 'Fitness motivation is shifting from performance and appearance toward longevity, and hybrid formats like HYROX are growing fast.',
    forClient: 'Training is one of Nike’s five priority sports; this is a culturally current way into it that PUMA is already pursuing.',
    questions: ['Does Nike have a credible point of view on training for long-term health?'],
  }),
  i('int-cc-genz-pr', ['cc-genz-pr'], {
    scope: 'cultural-consumer-intelligence',
    whyItMatters: 'Gen Z are competitive about their own progress, especially over shorter distances.',
    forClient: 'Personal-best moments at 5K and 10K are a more relevant stage for young runners than the marathon.',
    questions: ['What would a Nike platform built around the first 5K PR look like?'],
  }),
  i('int-cc-women', ['cc-women', 'cc-flag'], {
    scope: 'cultural-consumer-intelligence',
    whyItMatters: 'Women’s sport audiences are large, growing and unusually values-driven in how they choose brands.',
    forClient: 'Nike has assets in place — girls flag football, NIKE Skims, the 2027 Women’s World Cup — but the audience rewards conviction, not presence.',
    questions: ['What is Nike’s single, ownable promise to women athletes for 2027?'],
  }),
  i('int-cc-football-ent', ['cc-football-ent', 'cc-flag'], {
    scope: 'cultural-consumer-intelligence',
    whyItMatters: 'Football marketing now competes with entertainment, not just with other sports brands.',
    forClient: 'Nike reclaimed big-event cultural attention at the World Cup; the question is how to sustain it between tournaments.',
    questions: ['Which of the film’s storylines can carry into the club season and the 2027 Women’s World Cup?'],
  }),
  i('int-cc-strava-shoes', ['cc-strava-shoes'], {
    scope: 'cultural-consumer-intelligence',
    whyItMatters: 'Everyday runners are choosing ASICS and adidas models, a sign of where running credibility is being earned.',
    forClient: 'Nike is in the top three, but the most-loved models belong to rivals. That is a product and storytelling gap at the everyday level.',
    questions: ['Which Nike shoe is the everyday runner’s answer to the Novablast and Evo SL?'],
  }),
  i('int-cc-lifestyle', ['cc-lifestyle'], {
    scope: 'cultural-consumer-intelligence',
    whyItMatters: 'The lifestyle sneaker cycle has cooled; performance product and apparel are carrying demand across brands.',
    forClient: 'Performance-led style may be Nike’s best route back to lifestyle relevance, rather than retro franchises alone.',
    questions: ['Can performance innovation become Nike’s next lifestyle story?'],
  }),
  i('int-cc-innovation', ['cc-innovation'], {
    scope: 'cultural-consumer-intelligence',
    whyItMatters: 'Innovation claims are multiplying, so proof and clarity will separate brands.',
    forClient: 'Nike needs one clear innovation story per shoe that a non-expert can repeat.',
    questions: ['What is the one-sentence innovation claim for each of the four race shoes?'],
  }),
]

/* Executive summaries — the most important takeaways per module. */
export const moduleSummaries = {
  'business-pulse': {
    findingIds: ['bp-q2-results', 'bp-mix', 'bp-geo', 'bp-full-stride'],
    takeaways: [
      'Revenue fell 11% in Q2 FY27 as Nike pulled back Sportswear, Jordan and China supply; Performance Sports held flat.',
      'Greater China is the steepest decline (−29%) and is being rebuilt from fewer, owned channels.',
      'Full Stride Ahead sets FY31 targets, but Nike itself points to fiscal 2029 as the turning point.',
    ],
  },
  'competitive-intelligence': {
    findingIds: ['ci-adidas-q3', 'ci-on-q3', 'ci-nb-2025', 'ci-puma-warning', 'cc-strava-shoes'],
    takeaways: [
      'adidas, On and New Balance are growing; Nike and PUMA are both in resets.',
      'adidas is winning everyday running credibility; On is selling performance as premium culture.',
      'PUMA warned on profit again in December and is betting on a new brand purpose for 2027.',
    ],
  },
  'cultural-consumer-intelligence': {
    findingIds: ['cc-running-growth', 'cc-clubs', 'cc-strength', 'cc-women'],
    takeaways: [
      'Running is the category’s growth engine, and runners are trading up.',
      'Fitness is getting more social and more about longevity: clubs, strength and HYROX are growing fastest.',
      'Women’s sport audiences are at record levels and reward brands with conviction.',
    ],
  },
}

/* Worth Sharing — material a strategist could send to the client. */
export const worthSharing = [
  {
    id: 'ws-strava-2026',
    clientId: 'nike',
    sourceId: 'strava-yis',
    findingIds: ['cc-clubs', 'cc-strength', 'cc-strava-shoes'],
    title: 'Strava’s 2026 Year in Sport trend report',
    whatHappened: 'Strava’s 13th annual report: strength is now its third most popular activity, new clubs rose 50%, and adidas joined Nike and ASICS as a top-three running brand.',
    whyCare: 'It shows where everyday athletes are going — social, strength-led and longevity-minded — and which shoes they choose.',
    pov: 'Send with a note: the runner Nike needs to win in 2027 trains in a club, lifts twice a week and is chasing a 5K PR. Is our running story built for them?',
    basis: 'illustrative',
  },
]

/* Executive Intelligence Brief shown on the Explore overview. */
export const executiveBrief = {
  readTime: '2 min read',
  headline: 'Nike is shrinking to grow, and running is where it has to prove it.',
  summary:
    'Revenue fell 11% in the quarter to November as Nike pulled back Sportswear, Jordan and China supply on purpose; Performance held flat. Rivals are winning everyday runners while Nike invests in race shoes and marathons. The opening: make Nike the brand of the everyday runner, not only the race-day one.',
  basis: 'illustrative',
  changes: [
    { kind: 'new', label: 'New', text: 'Q2 FY27 results: revenue −11% (Dec 17)' },
    { kind: 'accelerating', label: 'Accelerating', text: 'Greater China decline, −29% (Dec 17)' },
    { kind: 'watch', label: 'Watch', text: 'adidas joins Strava’s top 3 running brands (Dec 1)' },
  ],
}
