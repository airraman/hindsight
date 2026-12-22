/*
 * Nike client profile — reference facts, each tied to sources.
 * Strategic framing in this file is limited to what Nike states.
 */

export const profile = {
  overview: {
    summary:
      'Designs and sells athletic footwear, apparel, equipment and accessories through wholesale partners and its own NIKE Direct channels (digital and Nike-owned stores).',
    fiscalYear: 'Fiscal year ends May 31. Fiscal 2027 runs June 1, 2026 – May 31, 2027.',
    sourceIds: ['nke-q2fy27', 'nke-q4fy26'],
  },
  brands: [
    { name: 'Nike', note: 'NIKE Brand: Sportswear and Performance Sports' },
    { name: 'Jordan Brand', note: 'Reported within NIKE Brand' },
    { name: 'Converse', note: 'Reported separately' },
  ],
  categories: ['NIKE Sportswear', 'Performance Sports', 'Jordan Brand', 'Converse'],
  geographies: {
    current: ['North America', 'Europe, Middle East & Africa', 'Greater China', 'Asia Pacific & Latin America'],
    note: 'Pace includes “a realignment to three geographies.”',
    sourceIds: ['nke-q2fy27', 'nke-q1fy27'],
  },
  priorities: {
    label: 'Full Stride Ahead (Investor Day, Nov 17, 2026)',
    items: [
      'Five priority performance sports — running, training, global football, basketball and outdoor — plus Sportswear',
      '23 priority countries',
      'Pace operating model transformation',
    ],
    sourceIds: ['nke-investor-day', 'nke-q1fy27'],
  },
  leadership: [
    { name: 'Elliott Hill', role: 'President & CEO', sourceIds: ['nke-q2fy27'] },
    { name: 'Dave Denton', role: 'EVP & CFO (from Aug 17, 2026)', sourceIds: ['nke-cfo', 'nke-q2fy27'] },
    { name: 'Jane Ewing', role: 'EVP & Chief Commercial Officer (from Sep 7, 2026)', sourceIds: ['nke-cco'] },
  ],
}

/*
 * Competitor set. `coverage` records the window in which we actually
 * reviewed the competitor's own newsroom. Inside that window, no
 * findings means "No significant new activity identified". Outside it,
 * or where no newsroom could be read, the status is "Insufficient
 * information available": missing data is never treated as inactivity.
 */
export const competitors = [
  {
    id: 'adidas',
    name: 'adidas',
    detail: 'Herzogenaurach · Public (XETRA)',
    coverage: { from: '2026-12-01', to: '2026-12-21', method: 'Newsroom listing and trade press' },
  },
  {
    id: 'puma',
    name: 'PUMA',
    detail: 'Herzogenaurach · Public (XETRA)',
    coverage: { from: '2026-11-15', to: '2026-12-21', method: 'Corporate newsroom listing' },
  },
  {
    id: 'new-balance',
    name: 'New Balance',
    detail: 'Boston · Private',
    coverage: null,
    coverageNote: 'Newsroom could not be accessed; trade press only.',
  },
  {
    id: 'on',
    name: 'On',
    detail: 'Zurich · Public (NYSE)',
    coverage: { from: '2026-11-20', to: '2026-12-21', method: 'Press room listing' },
  },
]
