/*
 * CROSS-MODULE RELATIONSHIPS (Nike workspace)
 * Links between findings in different modules. Each link carries a
 * short rationale. The link is a judgement, so it is shown as
 * interpretation, never as a fact. Only add a link when the rationale
 * would survive a strategist asking "why are these connected?"
 *
 * type: explains | compounds | corroborates | contrasts | contextualizes
 * Links are undirected for display; `from` is the finding that does the
 * explaining or adds the context.
 */

const r = (id, from, to, type, rationale) => ({ id, from, to, type, rationale, basis: 'illustrative' })

export const relationships = [
  /* Macro → Business Pulse */
  r('rel-ieepa-tariffs', 'mx-ieepa-ruling', 'bp-tariffs', 'explains',
    'The February ruling made IEEPA duties refundable in principle, which is the basis for the $986M tariff recovery that lifted Nike’s Q4 FY26 gross margin.'),
  r('rel-flip-sourcing', 'mx-forced-labor-301', 'mx-sourcing-concentration', 'compounds',
    'The new 12.5% rate applies to Vietnam and China, which together made about 68% of NIKE Brand footwear in fiscal 2026.'),
  r('rel-vietnam-sourcing', 'mx-vietnam-excess', 'mx-sourcing-concentration', 'compounds',
    'A proposed rate of up to 35% on all goods of Vietnam would fall on the country that makes about half of Nike’s footwear, unless footwear is exempted.'),
  r('rel-tariff-margin', 'mx-vietnam-excess', 'bp-margin', 'contrasts',
    'Lower North America tariffs helped Q2 gross margin; a higher Vietnam rate would work against that tailwind.'),
  r('rel-china-geo', 'mx-china-demand', 'bp-geo', 'contextualizes',
    'Weak goods spending in China is the backdrop to Nike’s −29% Greater China quarter.'),
  r('rel-china-reset', 'mx-china-demand', 'bp-china-reset', 'contrasts',
    'Nike attributes much of its China decline to its own reset of online distribution; weak consumer goods spending means not all of it is self-directed.'),
  r('rel-currency-geo', 'mx-currency', 'bp-geo', 'explains',
    'Currency accounts for the gap between Greater China’s −29% reported and −32% currency-neutral decline.'),
  r('rel-market-wholesale', 'mx-athletic-marketplace', 'bp-channels', 'contextualizes',
    'The retailer that now owns Foot Locker describes a “challenging athletic footwear marketplace” in the same season Nike’s wholesale revenue fell 12%.'),
  r('rel-consolidation-wholesale', 'mx-retail-consolidation', 'bp-channels', 'contextualizes',
    'With DICK’S and Foot Locker under one owner, two major athletic-footwear doors for any brand now answer to a single buyer.'),
  r('rel-agentic-digital', 'mx-agentic-commerce', 'bp-channels', 'contextualizes',
    'Nike is opening a new conversational storefront on Google while its own digital revenue fell 13% in Q2.'),
  r('rel-destruction-reset', 'mx-eu-destruction', 'bp-sportswear-reset', 'contextualizes',
    'In the EU, excess unsold product can no longer simply be destroyed, which raises the value of cutting models and orders upstream, as Nike is doing in Sportswear.'),

  /* Macro → Culture & competition */
  r('rel-market-promo', 'mx-athletic-marketplace', 'cc-promo', 'corroborates',
    'Retailer and brand describe the same market: cautious, promotional and harder at full price.'),
  r('rel-participation-clubs', 'mx-participation', 'cc-clubs', 'corroborates',
    'Record participation and fast-growing clubs point the same way: more people active, more of it social.'),
  r('rel-participation-strength', 'mx-participation', 'cc-strength', 'contextualizes',
    'Only 32% of Americans meet activity guidelines, which is the room a health-and-longevity motivation could grow into.'),
  r('rel-robots-innovation', 'mx-robotic-manufacturing', 'cc-innovation', 'contextualizes',
    'On’s robotic uppers are manufacturing innovation used as product innovation, part of the wider race to prove running technology.'),

  /* Culture ↔ Business ↔ Competition */
  r('rel-running-race', 'cc-running-growth', 'bp-race-shoes', 'contextualizes',
    'Running carries about 60% of U.S. footwear growth; Nike’s answer so far is weighted to race shoes and marathons.'),
  r('rel-strava-adidas', 'cc-strava-shoes', 'ci-adidas-ekiden', 'corroborates',
    'adidas’s rise on Strava and its community-rooted running film are two expressions of the same credibility push.'),
  r('rel-strava-race', 'cc-strava-shoes', 'bp-race-shoes', 'contrasts',
    'The most-logged everyday shoes are ASICS and adidas models, while Nike’s pipeline news is about race-day shoes.'),
  r('rel-tradeup-on', 'cc-trading-up', 'ci-on-q3', 'corroborates',
    'Runners trading up to $150+ shoes is the demand On’s premium pricing and 17.8% growth rest on.'),
  r('rel-lifestyle-mix', 'cc-lifestyle', 'bp-mix', 'corroborates',
    'Lifestyle softness across brands matches Nike’s own split: Sportswear −16%, Performance flat.'),
  r('rel-strength-puma', 'cc-strength', 'ci-puma-q3', 'corroborates',
    'Strava’s HYROX growth and PUMA’s strong HYROX-related product sales describe the same training shift.'),
  r('rel-clubs-world-of-race', 'cc-clubs', 'bp-world-of-race', 'contextualizes',
    'Club growth is the community behavior Nike’s World of Race and Nike Run Club are positioned to serve.'),
  r('rel-women-holmberg', 'cc-women', 'ci-on-holmberg', 'contextualizes',
    'On is co-creating women’s football product as women’s sport audiences reach record levels.'),
  r('rel-women-flag', 'cc-women', 'cc-flag', 'contextualizes',
    'Nike’s girls flag football pathway and the 2027 Women’s World Cup sit inside a record-size women’s sport audience.'),
]
