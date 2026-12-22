/*
 * LAYER 2 — INTELLIGENCE FINDINGS (Nike workspace)
 * Factual developments only. No finding says what something means —
 * that belongs in interpretations.js. Quotes are verbatim from the
 * cited source; paraphrase is marked as such.
 */

const f = (id, fields) => ({ id, clientId: 'nike', confidence: 'high', evidence: 'verified-primary', ...fields })

/* ============================================================
 * 01 BUSINESS PULSE
 * ============================================================ */
const bp = (id, section, fields) => f(id, { module: 'business-pulse', section, subject: 'nike', ...fields })

const businessPulse = [
  /* --- Business overview --- */
  bp('bp-q2-results', 'overview', {
    category: 'Financial performance',
    subcategory: 'Quarterly results',
    headline: 'Revenue fell 11% to $11.0 billion in Q2 FY27',
    observation:
      'For the quarter ended November 30, 2026, NIKE, Inc. revenues were $11.0 billion, down 11% on a reported and currency-neutral basis. Operating income fell 18% to $820 million. Net income fell 31% to $543 million; diluted EPS was $0.37 versus $0.53 a year earlier.',
    date: '2026-12-17',
    period: 'Q2 FY27',
    sourceIds: ['nke-q2fy27'],
  }),
  bp('bp-margin', 'overview', {
    category: 'Financial performance',
    subcategory: 'Profitability',
    headline: 'Gross margin edged up to 40.8% despite higher discounts',
    observation:
      'Gross margin expanded 20 basis points to 40.8%, “primarily due to lower product costs, reflecting lower tariffs in North America and supply chain initiatives, as well as favorable changes in net foreign currency exchange rates, partially offset by higher discounts.” Demand creation expense fell 10% to $1.15 billion.',
    date: '2026-12-17',
    period: 'Q2 FY27',
    sourceIds: ['nke-q2fy27'],
  }),
  bp('bp-mix', 'overview', {
    category: 'Category performance',
    headline: 'Sportswear fell 16% while Performance Sports held flat',
    observation:
      'NIKE Sportswear revenue was $5.44 billion, down 16%. Performance Sports was $3.70 billion, down 1% reported and flat currency-neutral. Jordan Brand was $1.67 billion, down 13%. Converse was $218 million, down 27%.',
    date: '2026-12-17',
    period: 'Q2 FY27',
    sourceIds: ['nke-q2fy27'],
  }),
  bp('bp-geo', 'overview', {
    category: 'Geographic performance',
    headline: 'Greater China revenue fell 29%; every geography declined',
    observation:
      'Greater China revenue was $1.01 billion, down 29% reported and 32% currency-neutral. North America fell 8% to $5.21 billion, EMEA fell 12% to $2.98 billion and APLA fell 3% to $1.61 billion.',
    date: '2026-12-17',
    period: 'Q2 FY27',
    sourceIds: ['nke-q2fy27'],
  }),
  bp('bp-channels', 'overview', {
    category: 'Channel performance',
    headline: 'Wholesale fell 12%; NIKE Direct fell 9%',
    observation:
      'NIKE Brand wholesale revenues were $6.6 billion, down 12%. NIKE Direct revenues were $4.2 billion, down 9%, with digital down 13% and NIKE-owned stores down 4%. Inventories were $7.5 billion, down 3%.',
    date: '2026-12-17',
    period: 'Q2 FY27',
    sourceIds: ['nke-q2fy27'],
  }),
  bp('bp-outlook', 'overview', {
    category: 'Forward guidance',
    headline: 'Fiscal 2027 outlook reaffirmed: high-single-digit revenue decline',
    observation:
      'Nike reaffirmed its fiscal 2027 outlook: revenues to decline in the high-single-digit range, an adjusted operating margin of approximately 6%, and adjusted diluted EPS of $1.15 to $1.35, excluding approximately $0.15 of Pace restructuring expenses.',
    date: '2026-12-17',
    period: 'FY27',
    sourceIds: ['nke-q2fy27'],
  }),
  bp('bp-stock', 'overview', {
    category: 'Stock performance',
    headline: 'Shares fell 5% the day after results',
    observation:
      'Fortune reported that Nike shares fell 5% on the Friday after the Q2 release and that the stock is down by half so far this year. Market capitalization and analyst sentiment were not captured from the sources reviewed.',
    date: '2026-12-18',
    sourceIds: ['fortune-nke'],
    evidence: 'verified-secondary',
    confidence: 'medium',
  }),

  /* --- Leadership & organization --- */
  bp('bp-hill', 'leadership', {
    category: 'Executive commentary',
    headline: 'Hill: recovery “will take time” to show in results',
    observation:
      'Elliott Hill, President & CEO: “Consistent with the path we outlined at Investor Day, it will take time for that progress to show up in our overall results.” Fortune reports Hill also said: “Restoring growth for Nike Sportswear, Jordan and Greater China will require additional action, investment, and time.”',
    date: '2026-12-17',
    sourceIds: ['nke-q2fy27', 'fortune-nke'],
  }),
  bp('bp-denton', 'leadership', {
    category: 'Executive commentary',
    headline: 'CFO Denton: “deliberate choices to improve the quality of our revenue”',
    observation:
      'Dave Denton, EVP & CFO: “We are making deliberate choices to improve the quality of our revenue.” SGI Europe reports Denton expects “a promotional marketplace and a more cautious consumer” in the second half.',
    date: '2026-12-17',
    sourceIds: ['nke-q2fy27', 'sgi-nke-q2'],
  }),
  bp('bp-cfo', 'leadership', {
    category: 'Leadership change',
    subcategory: 'CFO',
    headline: 'Dave Denton became CFO on August 17, succeeding Matthew Friend',
    observation:
      'Nike named David M. Denton Executive Vice President and Chief Financial Officer, effective August 17, 2026. Denton was CFO and EVP of Pfizer from May 2022, CFO of Lowe’s from 2018 to 2022, and spent about two decades at CVS Health, including as CFO. Matthew Friend stepped down as CFO and remained through September 4.',
    date: '2026-06-23',
    sourceIds: ['nke-cfo'],
  }),
  bp('bp-cco', 'leadership', {
    category: 'Leadership change',
    subcategory: 'Chief Commercial Officer',
    headline: 'Jane Ewing joined as Chief Commercial Officer on September 7',
    observation:
      'Jane Ewing joined as Executive Vice President & Chief Commercial Officer, effective September 7, 2026, reporting to Elliott Hill. She leads the global Marketplace organization, including Sales and Nike Direct. She spent about 14 years at Walmart, including as Interim CEO for Sam’s Club China, and previously led one of Diageo’s largest global divisions.',
    date: '2026-08-27',
    sourceIds: ['nke-cco'],
  }),
  bp('bp-pace', 'leadership', {
    category: 'Organizational change',
    headline: 'Pace: three geographies, a new campus in India, $2.5B of savings by FY31',
    observation:
      'Pace is “an operating model transformation to accelerate and scale the success of the Sport Offense.” It includes modernizing the global supply chain, a new campus in India and “a realignment to three geographies.” Nike targets approximately $2.5 billion of annualized run-rate savings by fiscal 2031, with approximately $1.3 billion of pre-tax charges, primarily employee-related.',
    date: '2026-10-01',
    sourceIds: ['nke-q1fy27', 'nke-q2fy27'],
  }),

  /* --- Business developments --- */
  bp('bp-full-stride', 'developments', {
    category: 'Strategic priorities',
    headline: 'Investor Day: “Full Stride Ahead” targets $5B of growth by FY31',
    observation:
      'At its first investor day since 2017, Nike introduced “Full Stride Ahead.” Using fiscal 2027 as the base, it expects $5 billion of incremental revenue through fiscal 2031, operating margins of 12% to 14% and adjusted EPS of $3.00 to $3.50 by fiscal 2031. Five priority performance sports plus Sportswear are expected to drive more than 90% of revenue growth. “In fiscal year 29, we expect an important turning point.”',
    date: '2026-11-17',
    sourceIds: ['nke-investor-day'],
  }),
  bp('bp-china-reset', 'developments', {
    category: 'Distribution',
    subcategory: 'Greater China',
    headline: 'China online points of sale cut from more than 2,000 to five',
    observation:
      'SGI Europe reports that in January Nike will go from more than 2,000 online points of sale in China to five: Tmall, JD.com, Douyin, Nike.com and the Nike app, and that Nike closes its own Tmall outlet on December 29. Hill called the prior online presence “undifferentiated” and “very promotional.” At Investor Day, Nike said it expects Greater China revenue “to be roughly flat from FY27 to FY31.”',
    date: '2026-12-17',
    sourceIds: ['sgi-nke-q2', 'nke-investor-day'],
    evidence: 'verified-secondary',
    confidence: 'medium',
  }),
  bp('bp-sportswear-reset', 'developments', {
    category: 'Product',
    subcategory: 'Sportswear and Jordan',
    headline: 'Sportswear model count cut in half; Jordan supply right-sized',
    observation:
      'At Investor Day, Nike said “we’re cutting the number of models in half” in Sportswear and is “right-sizing supply” for Jordan. On the Q2 call, management described the trade-off as “quality of revenue over volume”; SGI Europe paraphrases Nike as cancelling orders for slow-moving products.',
    date: '2026-12-17',
    sourceIds: ['nke-investor-day', 'sgi-nke-q2'],
  }),
  bp('bp-race-shoes', 'developments', {
    category: 'Product',
    subcategory: 'Running',
    headline: 'Four race shoes instead of one, and longer marathon partnerships',
    observation:
      'SGI Europe reports Nike now has “four race shoes instead of one”: Alphafly 4 this quarter, Apex in January, Swooshfly in February (starting in China) and Vaporfly 5 in early fall. The Chicago Marathon partnership was extended 10 years and Shanghai Marathon five years; Shanghai drew 380,000 registrations for 30,000 places.',
    date: '2026-12-17',
    sourceIds: ['sgi-nke-q2'],
    evidence: 'verified-secondary',
    confidence: 'medium',
  }),
  bp('bp-world-of-race', 'developments', {
    category: 'Partnerships',
    subcategory: 'Running',
    headline: 'Nike expanded its “World of Race” runner ecosystem',
    observation:
      'Nike added the San Antonio Marathon and renewed partnerships with the Chicago, Shanghai, SP City (São Paulo) and Portland marathons and BOLDERBoulder. New fueling partnerships with Science in Sport and The Feed, a Chicago race-weekend concierge pilot and the women’s After Dark Tour sit within the framework; Nike Run Club “delivers guided runs, expert coaching and training plans.”',
    date: '2026-12-09',
    sourceIds: ['nke-world-of-race'],
  }),
  bp('bp-acg', 'developments', {
    category: 'Strategic priorities',
    subcategory: 'Outdoor',
    headline: 'ACG targeted to add more than $1B and grow to 8,000 doors',
    observation:
      'Nike expects ACG to “contribute more than $1 billion in incremental revenue from the beginning of fiscal 2028 through fiscal 2031,” growing distribution “from approximately 3,000 doors in fiscal 2027 to 8,000 by fiscal 2031.” Running is cited as “more than a billion dollars of revenue growth opportunity” over the same period.',
    date: '2026-11-17',
    sourceIds: ['nke-investor-day'],
  }),
  bp('bp-tariffs', 'developments', {
    category: 'Cost & trade',
    headline: 'Tariff recovery lifted Q4 FY26 margin; lower tariffs helped Q2',
    observation:
      'In Q4 FY26, “the expected recovery of the IEEPA tariffs of $986 million increased gross margin by approximately 900 basis points.” In Q2 FY27, lower tariffs in North America were among the drivers of gross margin expansion.',
    date: '2026-06-30',
    sourceIds: ['nke-q4fy26', 'nke-q2fy27'],
  }),
  bp('bp-grassroots', 'developments', {
    category: 'Partnerships',
    subcategory: 'Grassroots & NIL',
    headline: 'Girls flag football added to The Opening; Duke joins NIL program',
    observation:
      'Nike’s invite-only high school showcase, The Opening, adds girls flag football for the first time in 2027, with regional events at NFL facilities. Separately, Nike added Duke to its Blue Ribbon Elite NIL program and extended the university partnership through 2037.',
    date: '2026-12-14',
    sourceIds: ['nke-opening-flag', 'nke-duke'],
  }),
]

/* ============================================================
 * 02 COMPETITIVE INTELLIGENCE
 * Each finding names its competitor (subject) and activity type.
 * ============================================================ */
const ci = (id, subject, activityType, fields) =>
  f(id, { module: 'competitive-intelligence', section: 'activity', subject, activityType, ...fields })

const competitive = [
  /* --- adidas --- */
  ci('ci-adidas-q3', 'adidas', 'business', {
    category: 'Competitive performance',
    headline: 'adidas posted record Q3 results and raised its profit outlook',
    observation:
      'Q3 2026 revenue was € 7,252 million, up 9% (7% currency-neutral). Operating profit rose 37% to € 1,008 million, a 13.9% margin. Apparel grew 19% currency-neutral while footwear was flat; DTC grew 17%. North America grew 12% and Greater China 13% currency-neutral; Europe fell 4%. Full-year operating profit outlook raised to around € 2.5 billion.',
    date: '2026-10-29',
    period: 'Q3 2026',
    sourceIds: ['adidas-q3'],
  }),
  ci('ci-adidas-ekiden', 'adidas', 'campaign', {
    category: 'Campaign launch',
    headline: 'adidas Japan launched an ekiden brand film, “You got this”',
    observation:
      'adidas Japan released a brand film built around ekiden relay culture, tagline “Everything is a tailwind. You got this.”, as part of its YOU GOT THIS campaign. It runs alongside a free six-day exhibition at RAYARD MIYASHITA PARK in Shibuya and the seven-model ADIZERO EKIDEN COLLECTION, including the ADIZERO ADIOS PRO 5 and EVO SL 2.',
    date: '2026-12-16',
    sourceIds: ['marketech-ekiden'],
    evidence: 'verified-secondary',
    campaign: {
      title: 'You got this',
      line: 'Everything is a tailwind.',
      format: 'Brand film + exhibition + product collection',
      market: 'Japan',
    },
  }),
  ci('ci-adidas-harden', 'adidas', 'product', {
    category: 'Product launch',
    headline: 'James Harden Vol 11 and an adidas x Rick Owens reissue',
    observation: 'The adidas newsroom listed James Harden Vol 11 and an adidas x Rick Owens Mastodon reissue on December 8. Item bodies were not reviewed.',
    date: '2026-12-08',
    sourceIds: ['adidas-newsroom'],
    confidence: 'medium',
  }),
  ci('ci-adidas-heritage', 'adidas', 'product', {
    category: 'Product launch',
    headline: 'adiPure evolution and an All Blacks retro range',
    observation: 'The adidas newsroom listed the adiPure evolution and an All Blacks retro range on December 1, and a Filipinas national team home kit on December 11. Item bodies were not reviewed.',
    date: '2026-12-01',
    sourceIds: ['adidas-newsroom'],
    confidence: 'medium',
  }),

  /* --- PUMA --- */
  ci('ci-puma-q3', 'puma', 'business', {
    category: 'Competitive performance',
    headline: 'PUMA sales fell 6.3% in Q3 as its reset continued',
    observation:
      'Q3 2026 sales were down 6.3% currency adjusted to € 1,776.2 million, “due to reset measures and softer demand in North America and EMEA.” North America fell 17.2% while Asia/Pacific grew 10.0%. Gross margin rose about 420 basis points to 49.5%; EBIT was € −11.4 million. CEO Arthur Hoeld cited momentum in Running and NITRO™, and HYROX-related product growth.',
    date: '2026-10-30',
    period: 'Q3 2026',
    sourceIds: ['puma-q3'],
  }),
  ci('ci-puma-purpose', 'puma', 'campaign', {
    category: 'Brand positioning',
    headline: 'PUMA readies a new brand purpose: “sport is the greatest force on earth”',
    observation:
      'Hoeld: “We also made important progress on our new brand purpose, rooted in our belief that sport is the greatest force on earth. From next year, it will sharpen our focus and strengthen how we connect with consumers around the world.” He restated the ambition to “become a Top 3 Global Sports Brand.” ANTA Sports became PUMA’s largest shareholder in October.',
    date: '2026-10-30',
    sourceIds: ['puma-q3'],
    campaign: {
      title: 'Sport is the greatest force on earth',
      line: 'New brand purpose, from 2027',
      format: 'Brand platform (announced)',
      market: 'Global',
    },
  }),
  ci('ci-puma-warning', 'puma', 'business', {
    category: 'Business development',
    headline: 'PUMA warned FY26 EBIT will fall below its guidance range',
    observation:
      'PUMA expects FY 2026 EBIT below its € −80 million to € −130 million range, citing an impairment of about € 30 million on receivables from its licensing partner in the US and Canada, “which is currently unable to meet its payment obligations.” PUMA expects the situation to “affect its business in 2027.”',
    date: '2026-12-11',
    sourceIds: ['puma-ebit-warning'],
  }),
  ci('ci-puma-cricket', 'puma', 'athlete', {
    category: 'Athlete relationship',
    headline: 'PUMA signed cricketer Vaibhav Sooryavanshi',
    observation: 'PUMA announced “a landmark deal” with Vaibhav Sooryavanshi, framed as a bet on “the future of cricket.” Release body not reviewed.',
    date: '2026-12-03',
    sourceIds: ['puma-cricket'],
    confidence: 'medium',
  }),
  ci('ci-puma-md', 'puma', 'business', {
    category: 'Leadership',
    headline: 'PUMA named Gavin Young Managing Director, Cluster North',
    observation: 'Announced in PUMA’s corporate newsroom. Release body not reviewed.',
    date: '2026-12-03',
    sourceIds: ['puma-md'],
    confidence: 'medium',
  }),
  ci('ci-puma-shanghai', 'puma', 'retail', {
    category: 'Retail',
    headline: 'PUMA opened a motorsport concept store in Shanghai',
    observation: 'PUMA described it as the world’s first motorsport concept store. Release body not reviewed.',
    date: '2026-11-30',
    sourceIds: ['puma-shanghai'],
    confidence: 'medium',
  }),

  /* --- On --- */
  ci('ci-on-q3', 'on', 'business', {
    category: 'Competitive performance',
    headline: 'On grew net sales 17.8% at constant currency in Q3',
    observation:
      'Q3 2026 net sales were CHF 931.4 million, up 17.2% (17.8% constant currency). DTC rose 25.0% to CHF 393.3 million and wholesale 12.2% to CHF 538.2 million. APAC grew 31.1%, EMEA 17.9% and the Americas 12.4%. Gross margin was 72.6%, including CHF 52.6 million of U.S. tariff refunds.',
    date: null,
    period: 'Q3 2026',
    sourceIds: ['on-q3'],
  }),
  ci('ci-on-zendaya', 'on', 'campaign', {
    category: 'Campaign launch',
    headline: 'Zendaya x On: from a Spike Jonze film to a second, action-film campaign',
    observation:
      'On launched its first collection co-created with Zendaya on April 9, 2026 with “Shape of Dreams,” a film directed by Spike Jonze. A second co-created collection launched globally on October 1, 2026 with an action-film-inspired campaign and pop-ups in Los Angeles, Paris, Tokyo and Chengdu (aggregated report; On’s own release not located).',
    date: '2026-10-01',
    sourceIds: ['on-zendaya-1', 'on-zendaya-2'],
    evidence: 'verified-secondary',
    confidence: 'medium',
    campaign: {
      title: 'Shape of Dreams',
      line: 'Zendaya x On, directed by Spike Jonze',
      format: 'Co-created collection + film + pop-ups',
      market: 'Global',
    },
  }),
  ci('ci-on-holmberg', 'on', 'athlete', {
    category: 'Athlete relationship',
    headline: 'On signed Arsenal defender Smilla Holmberg to co-create women’s football product',
    observation: 'On added Smilla Holmberg to its elite football line-up to co-create women’s football products.',
    date: '2026-12-18',
    sourceIds: ['on-holmberg'],
  }),
  ci('ci-on-textile', 'on', 'business', {
    category: 'Strategic move',
    headline: 'On signed textile-to-textile recycling agreements with five partners',
    observation: 'Agreements with Loop Industries, Spinnova, Circ, Cyclone and Samsara Eco to address textile waste in its supply chain.',
    date: '2026-12-16',
    sourceIds: ['on-textile'],
  }),
  ci('ci-on-federer', 'on', 'activation', {
    category: 'Activation & experience',
    headline: 'On staged tennis culture events in São Paulo with Roger Federer',
    observation: '“On Clubhouse Nights” and “On Second Serve” events at Pacaembu Gymnasium with Roger Federer and João Fonseca.',
    date: '2026-12-08',
    sourceIds: ['on-federer'],
  }),
  ci('ci-on-segura', 'on', 'athlete', {
    category: 'Athlete relationship',
    headline: 'On signed sprinter Berta Segura to its “Elle8” team',
    observation: 'Spanish sprinter Berta Segura joins On’s Elle8 team coached by Louis Heyer.',
    date: '2026-12-02',
    sourceIds: ['on-segura'],
  }),
  ci('ci-on-fund', 'on', 'partnership', {
    category: 'Partnership',
    headline: 'On, Adyen and Kiva launched a $1M fund for women founders',
    observation: 'A three-year Women’s Opportunity Fund backing women founders.',
    date: '2026-12-01',
    sourceIds: ['on-fund'],
  }),
  ci('ci-on-eth', 'on', 'product', {
    category: 'Innovation',
    headline: 'On formed a multi-year research alliance with ETH Zurich',
    observation: 'A multi-year strategic alliance with ETH Zurich on the future of movement and sportswear.',
    date: '2026-11-25',
    sourceIds: ['on-eth'],
  }),
  ci('ci-on-stores', 'on', 'retail', {
    category: 'Retail',
    headline: 'On opened four new U.S. stores in Q4',
    observation: 'New stores in Miami, Philadelphia, Tysons Corner and Dallas.',
    date: '2026-11-20',
    sourceIds: ['on-us-stores'],
  }),

  /* --- New Balance --- */
  ci('ci-nb-2025', 'new-balance', 'business', {
    category: 'Competitive performance',
    headline: 'New Balance grew 19% to $9.2 billion in 2025',
    observation:
      'New Balance reported 2025 sales up 19% to $9.2 billion, its fifth consecutive year of double-digit growth. SGB reports that CEO Joe Preston said North America grew more than 20% and Europe more than 30%, and that the company is on track for $10 billion in 2026. Whether that target was met is not yet available.',
    date: '2026-02-19',
    period: 'FY 2025',
    sourceIds: ['nb-sgb'],
    evidence: 'verified-secondary',
  }),
  ci('ci-nb-ald', 'new-balance', 'campaign', {
    category: 'Campaign launch',
    headline: 'Aimé Leon Dore campaign for a Made in USA 993',
    observation:
      'Footwear Magazine reports Aimé Leon Dore’s Horween leather Made in USA 993v1 (US$399.99) released December 15 “following ALD’s December 3 campaign.” The campaign itself was not reviewed.',
    date: '2026-12-03',
    sourceIds: ['fwm-bronson'],
    evidence: 'reported',
    confidence: 'low',
    campaign: {
      title: 'Aimé Leon Dore × 993',
      line: 'Made in USA, Horween leather',
      format: 'Collaboration campaign',
      market: 'United States',
    },
  }),
  ci('ci-nb-bronson', 'new-balance', 'product', {
    category: 'Collaboration',
    headline: 'Action Bronson’s first original New Balance model, the 2811',
    observation: 'Two 2811 colorways released online in the U.S. on December 16 at US$179.99. The 2811 is Action Bronson and BAKLAVA’s first original New Balance model.',
    date: '2026-12-16',
    sourceIds: ['fwm-bronson'],
    evidence: 'verified-secondary',
  }),
  ci('ci-nb-miusa', 'new-balance', 'product', {
    category: 'Product launch',
    headline: 'Made in USA FW26 closed with the 992 “Sport Green”',
    observation: 'New Balance split nine Made in USA pairs into seven drops between September and December; the 992 “Sport Green” dropped December 17 as the finale.',
    date: '2026-12-17',
    sourceIds: ['sf-miusa'],
    evidence: 'verified-secondary',
  }),

  /* --- Nike benchmark --- */
  ci('ci-nike-rts', 'nike', 'campaign', {
    category: 'Campaign launch',
    headline: 'Nike’s World Cup film “Rip the Script”',
    observation:
      'SoccerBible described Nike’s “Rip the Script” World Cup campaign film as “a six minute(!) who’s who of stars,” with cameos including Erling Haaland, Kylian Mbappé, Cristiano Ronaldo, LeBron James, Travis Scott and Channing Tatum, alongside Mateo Alcantar, a young winner of one of Nike’s Toma tournaments.',
    date: '2026-06-04',
    sourceIds: ['soccerbible-rts'],
    evidence: 'verified-secondary',
    campaign: {
      title: 'Rip the Script',
      line: 'World Cup 2026 film',
      format: 'Six-minute film + shorts',
      market: 'Global',
    },
  }),
]

/* ============================================================
 * 03 CULTURAL & CONSUMER INTELLIGENCE
 * ============================================================ */
const cc = (id, section, fields) => f(id, { module: 'cultural-consumer-intelligence', subject: 'category', section, ...fields })

const cultural = [
  /* --- Consumer behavior --- */
  cc('cc-running-growth', 'consumer', {
    category: 'Purchasing behavior',
    headline: 'Running is 11% of U.S. footwear sales but about 60% of its growth',
    observation:
      'CNBC, citing Circana, reports that running was about 11% of U.S. footwear sales but accounted for about 60% of footwear growth in the 12 months to September 2026.',
    date: '2026-12-20',
    sourceIds: ['cnbc-running'],
    evidence: 'verified-secondary',
    confidence: 'medium',
    stat: { value: '60%', label: 'of U.S. footwear growth came from running' },
  }),
  cc('cc-trading-up', 'consumer', {
    category: 'Value perceptions',
    headline: 'Runners are trading up to $150+ shoes',
    observation:
      'Per Circana via CNBC, sub-$100 adult road running units fell about 5% versus two years earlier while $150–$200 shoes gained share of units. Data Purl data cited by CNBC shows the average online running shoe price up about 21% from September 2023 to September 2026, versus 10% for footwear overall.',
    date: '2026-12-20',
    sourceIds: ['cnbc-running'],
    evidence: 'verified-secondary',
    confidence: 'medium',
    stat: { value: '+21%', label: 'average online running shoe price, Sep 2023 – Sep 2026' },
  }),
  cc('cc-promo', 'consumer', {
    category: 'Value perceptions',
    headline: 'Nike expects a promotional market and a more cautious consumer',
    observation:
      'Nike’s Q2 gross margin gains were “partially offset by higher discounts.” SGI Europe reports CFO Dave Denton expects “a promotional marketplace and a more cautious consumer” in the second half of fiscal 2027.',
    date: '2026-12-17',
    sourceIds: ['nke-q2fy27', 'sgi-nke-q2'],
    evidence: 'verified-primary',
  }),

  /* --- Participation & community --- */
  cc('cc-clubs', 'community', {
    category: 'Participation & community',
    headline: 'New clubs on Strava rose 50% in 2026',
    observation:
      'Strava’s 2026 Year in Sport report says the number of new clubs on Strava increased by 50%. Frontpack Sports reports U.S. new clubs up 60% and more than 1.7 million clubs in total; those two figures are not in Strava’s release.',
    date: '2026-12-01',
    sourceIds: ['strava-yis', 'frontpack-strava'],
    stat: { value: '+50%', label: 'new clubs on Strava in 2026' },
  }),
  cc('cc-strength', 'community', {
    category: 'Attitudes to fitness',
    headline: 'Strength became Strava’s third most popular activity; Gen Z trains for longevity',
    observation:
      'Strength is now “the third most popular activity type on Strava,” with activities up 50% and more than 500 million strength workouts. Gen Z athletes recording strength more than doubled; 62% say they strength train for long-term health. HYROX-labelled activities more than doubled. PUMA separately cited strong growth in HYROX-related products in Q3.',
    date: '2026-12-01',
    sourceIds: ['strava-yis', 'puma-q3'],
    stat: { value: '62%', label: 'of Gen Z strength trainers do it for long-term health' },
  }),
  cc('cc-genz-pr', 'community', {
    category: 'Emerging behavior',
    headline: 'Gen Z recorded more personal bests than any other generation',
    observation: 'Strava reports Gen Z were more likely than any other generation to record PRs, with the biggest differences at 5K and 10K.',
    date: '2026-12-01',
    sourceIds: ['strava-yis'],
  }),

  /* --- Culture & communities --- */
  cc('cc-women', 'culture', {
    category: 'Sports & audiences',
    headline: 'Women’s sports viewing is on record pace: 28.3B minutes in 1H 2026',
    observation:
      'Nielsen reports 28.3 billion minutes of women’s sports viewed in the first half of 2026, “on record pace,” after 46 billion minutes in 2025 and 71% viewing growth since 2022. It counts 122.5 million U.S. fans and finds 60% of women’s sports fans have switched brands over a company’s values.',
    date: null,
    period: '1H 2026',
    sourceIds: ['nielsen-women'],
    stat: { value: '122.5M', label: 'U.S. fans of women’s sports' },
  }),
  cc('cc-flag', 'culture', {
    category: 'Emerging communities',
    subject: 'nike',
    headline: 'Girls flag football gets an elite pathway',
    observation:
      'Nike’s The Opening adds girls flag football in 2027 with regional events at NFL facilities and a Finals at Nike’s Beaverton campus. Nike places it within its wider flag football work ahead of the 2028 Los Angeles Olympics. At Investor Day, Nike described NIKE Skims as “creating new ways to serve women athletes” and pointed to the 2027 Women’s World Cup in Brazil.',
    date: '2026-12-14',
    sourceIds: ['nke-opening-flag', 'nke-investor-day'],
  }),
  cc('cc-football-ent', 'culture', {
    category: 'Cultural moments',
    subject: 'nike',
    headline: 'The World Cup became an entertainment crossover',
    observation:
      'Nike’s “Rip the Script” World Cup film cast footballers alongside LeBron James, Travis Scott and Channing Tatum on a Hollywood-style set, and featured a young Toma tournament winner from Los Angeles.',
    date: '2026-06-04',
    sourceIds: ['soccerbible-rts'],
    evidence: 'verified-secondary',
  }),

  /* --- Category trends --- */
  cc('cc-strava-shoes', 'category', {
    category: 'Running category',
    headline: 'adidas broke into Strava’s top three running shoe brands',
    observation:
      'Strava reports adidas “emerged as one of the most popular running shoe brands on Strava in 2026, breaking into the top three behind ASICS and Nike.” The Adizero Evo SL became the second most popular running shoe model, behind the ASICS Novablast.',
    date: '2026-12-01',
    sourceIds: ['strava-yis'],
  }),
  cc('cc-lifestyle', 'category', {
    category: 'Sport, fashion & lifestyle',
    headline: 'Lifestyle is soft while performance and apparel hold up',
    observation:
      'Nike Sportswear fell 16% in Q2 FY27 while Performance Sports held flat. adidas footwear was flat in Q3 while apparel grew 19% currency-neutral. PUMA reported sustained demand for low-profile sneakers in Asia/Pacific, especially the Speedcat.',
    date: '2026-12-17',
    sourceIds: ['nke-q2fy27', 'adidas-q3', 'puma-q3'],
  }),
  cc('cc-innovation', 'category', {
    category: 'Product & technology expectations',
    headline: 'Brands are racing to prove running innovation',
    observation:
      'Nike now has four race shoes in its pipeline (SGI Europe). PUMA credited its NITRO™ technology for running momentum. On formed a multi-year research alliance with ETH Zurich. Bernstein, cited by CNBC, finds more than half of On, Hoka and Brooks men’s DTC shoes are priced over $150.',
    date: '2026-12-20',
    sourceIds: ['sgi-nke-q2', 'puma-q3', 'on-eth', 'cnbc-running'],
    evidence: 'verified-secondary',
    confidence: 'medium',
  }),
]

/* ============================================================
 * 04 MACRO ENVIRONMENT & DISRUPTION
 * impact: direct (touches Nike's own operations or results) or
 * contextual (shapes the category Nike competes in).
 * horizon: immediate (in motion now) or structural (longer-term shift).
 * ============================================================ */
const mx = (id, section, fields) => f(id, { module: 'macro-environment', subject: 'macro', section, ...fields })

const macro = [
  /* --- Economic environment --- */
  mx('mx-athletic-marketplace', 'economic', {
    category: 'Consumer spending',
    headline: 'DICK’S, now owner of Foot Locker, calls athletic footwear “challenging”',
    observation:
      'DICK’S Sporting Goods reported Q3 2026 net sales up 23.2% to $5.13 billion, including Foot Locker. CEO Lauren Hobart: “We also made progress at Foot Locker and delivered a slightly positive comp, despite a continued challenging athletic footwear marketplace.” Foot Locker business comparable sales rose 0.5% (U.S. Foot Locker banner “up over 4%”); full-year Foot Locker comps guidance was maintained at negative 2% to flat.',
    date: '2026-11-24',
    sourceIds: ['dks-q3'],
    impact: 'direct',
    horizon: 'immediate',
  }),
  mx('mx-china-demand', 'economic', {
    category: 'Major markets',
    subcategory: 'Greater China',
    headline: 'China’s goods spending is barely growing: November retail sales +0.5%',
    observation:
      'Xinhua, reporting National Bureau of Statistics data, says November retail sales of consumer goods rose 0.5% year on year to 4.41 trillion yuan. For January–November, retail sales of services grew 4.9% while goods grew 0.8%. Caixin reports economists it surveyed had expected 0.9% growth for November. Neither source gives a clothing or footwear figure.',
    date: '2026-12-15',
    sourceIds: ['xinhua-china-retail', 'caixin-china-retail'],
    evidence: 'verified-secondary',
    impact: 'contextual',
    horizon: 'immediate',
  }),
  mx('mx-currency', 'economic', {
    category: 'Currency',
    headline: 'Currency moved Nike’s regional results only at the margin in Q2',
    observation:
      'In Q2 FY27, Greater China revenue fell 29% reported and 32% currency-neutral; EMEA fell 12% reported and 11% currency-neutral; North America and APLA were the same on both bases (−8% and −3%). Total NIKE, Inc. revenue was down 11% on both bases.',
    date: '2026-12-17',
    sourceIds: ['nke-q2fy27'],
    impact: 'direct',
    horizon: 'immediate',
  }),

  /* --- Technology & innovation --- */
  mx('mx-agentic-commerce', 'technology', {
    category: 'AI & retail technology',
    headline: 'Nike sells inside Google’s Gemini app and AI Mode',
    observation:
      'Nike integrated Google’s Universal Commerce Protocol-powered multi-item checkout “at launch in early June in the U.S.” Consumers can “explore and purchase Nike products simply and directly in the Gemini app and in AI Mode on Search … all while Nike maintains the consumer relationship.” The launch focused on football boots, kits and fan apparel ahead of the summer tournament.',
    date: '2026-05-19',
    sourceIds: ['nke-google-ai'],
    impact: 'direct',
    horizon: 'structural',
  }),
  mx('mx-robotic-manufacturing', 'technology', {
    category: 'Manufacturing innovation',
    headline: 'On scaled robot-made uppers thirtyfold and is weighing U.S. and European sites',
    observation:
      'Glossy reports On opened a second LightSpray site near Busan in April with “32 robots”; co-founder Caspar Coppetti said it “had increased LightSpray capacity thirtyfold.” Zurich has capacity for 150 pairs a day versus 1,500 at Busan. European and U.S. facilities “could tentatively begin in 2027”; locations and timelines “have not been finalized.”',
    date: '2026-07-09',
    sourceIds: ['glossy-lightspray'],
    evidence: 'verified-secondary',
    confidence: 'medium',
    impact: 'contextual',
    horizon: 'structural',
  }),

  /* --- Regulatory & geopolitical --- */
  mx('mx-sourcing-concentration', 'regulatory', {
    category: 'Sourcing exposure',
    headline: 'Vietnam makes 52% of NIKE Brand footwear and 34% of its apparel',
    observation:
      'Nike’s fiscal 2026 10-K: “factories in Vietnam, Indonesia and China manufactured approximately 52%, 27% and 16% of total NIKE Brand footwear,” and factories in Vietnam, Cambodia and China made approximately 34%, 15% and 12% of NIKE Brand apparel. Contract manufacturers operated 95 finished-goods footwear factories in 11 countries.',
    date: '2026-07-15',
    sourceIds: ['nke-10k-fy26'],
    impact: 'direct',
    horizon: 'structural',
  }),
  mx('mx-ieepa-ruling', 'regulatory', {
    category: 'Trade policy',
    headline: 'Supreme Court ruled IEEPA does not authorize tariffs',
    observation:
      'On February 20, 2026, in Learning Resources, Inc. v. Trump, the Supreme Court held that “IEEPA does not authorize the president to impose tariffs,” making the reciprocal and trafficking tariffs unlawful. Holland & Knight notes “the Court did not address whether refunds must be issued.” The same day, a 10% global tariff under Section 122 and new Section 301 investigations were announced.',
    date: '2026-02-20',
    sourceIds: ['hk-ieepa'],
    evidence: 'verified-secondary',
    impact: 'direct',
    horizon: 'immediate',
  }),
  mx('mx-forced-labor-301', 'regulatory', {
    category: 'Trade policy',
    subcategory: 'Section 301',
    headline: 'New 12.5% U.S. tariffs on Vietnam and China; 10% on Indonesia',
    observation:
      'Under Section 301 forced-labor investigations covering 60 economies, USTR imposed 12.5% tariffs on products of Vietnam and China and 10% on products of Indonesia, with exemptions listed in annexes, for goods entered on or after July 24, 2026. Our search of the annex text found no general footwear exemption; the full annexes were not reviewed line by line.',
    date: '2026-07-23',
    sourceIds: ['ustr-flip'],
    confidence: 'medium',
    impact: 'direct',
    horizon: 'immediate',
  }),
  mx('mx-vietnam-excess', 'regulatory', {
    category: 'Trade policy',
    subcategory: 'Section 301',
    headline: 'USTR proposes tariffs of up to 35% on all goods of Vietnam',
    observation:
      'USTR determined Vietnam’s practices on structural excess capacity are actionable and proposes “tariffs of up to 35 percent, net of existing Section 301 tariffs, on all goods of Vietnam, with exemptions,” or a 20% rate were Vietnam to reach an Agreement on Reciprocal Trade. Textiles, apparel and footwear are among sectors cited. Written comments are due January 5, 2027; a hearing is set for January 25, 2027. Whether footwear lines are exempt could not be confirmed: the annex was image-only.',
    date: '2026-12-03',
    sourceIds: ['fr-vietnam-301'],
    confidence: 'medium',
    impact: 'direct',
    horizon: 'immediate',
  }),
  mx('mx-eu-destruction', 'regulatory', {
    category: 'Sustainability regulation',
    headline: 'EU banned large companies from destroying unsold clothes and shoes',
    observation:
      'From July 19, 2026, under the Ecodesign for Sustainable Products Regulation, “large companies across the EU are prohibited from destroying unsold clothes, clothing accessories and footwear.” Medium-sized companies follow from 2030. Exceptions include unsafe, damaged or counterfeit items. The Commission cites estimates that 4–9% of textile products placed on the EU market are destroyed before use.',
    date: '2026-07-17',
    sourceIds: ['ec-destruction'],
    impact: 'direct',
    horizon: 'structural',
  }),
  mx('mx-eu-forced-labour', 'regulatory', {
    category: 'Labor & sourcing rules',
    headline: 'EU forced-labour ban applies from December 14, 2027',
    observation:
      'The European Commission states that “from 14 December 2027, no product made with forced labour may be sold in or exported from the EU market.” The regulation was adopted on November 19, 2024; a preparedness package and single portal launched June 30, 2026.',
    date: null,
    period: 'Applies Dec 14, 2027',
    sourceIds: ['ec-forced-labour'],
    impact: 'direct',
    horizon: 'structural',
  }),

  /* --- Structural category shifts --- */
  mx('mx-participation', 'structural', {
    category: 'Athletic participation',
    headline: 'A record 250 million Americans were active in 2025, but only 32% meet activity guidelines',
    observation:
      'SFIA’s 2026 Topline Report: “250 million Americans took part in at least one sport, fitness, or leisure activity in 2025,” with overall participation up 1.2%, below the 1.7% average since 2020. “32% of Americans are meeting the federal recommendation of 150 minutes per week.” Team sports passed 90 million participants; teen inactivity rose 4.4%; pickleball remained the fastest-growing sport.',
    date: '2026-03-12',
    sourceIds: ['sfia-topline'],
    impact: 'contextual',
    horizon: 'structural',
  }),
  mx('mx-retail-consolidation', 'structural', {
    category: 'Distribution & retail',
    headline: 'One retailer now runs both DICK’S and Foot Locker',
    observation:
      'DICK’S reports Foot Locker as a separate business segment following its acquisition, with a full-year Foot Locker net sales outlook of $7.4–7.5 billion. Foot Locker North America pro forma comps rose 1.3% in Q3 while International (Europe and Asia Pacific) fell 1.8%.',
    date: '2026-11-24',
    sourceIds: ['dks-q3'],
    impact: 'direct',
    horizon: 'structural',
  }),
]

export const findings = [...businessPulse, ...competitive, ...cultural, ...macro]
