/*
 * Simulated competitor discovery. In the prototype, suggestions come
 * from this static list keyed by industry — no search is performed.
 * Descriptions are deliberately generic; an administrator approves,
 * edits or removes every suggestion before research starts.
 */

const c = (name, website, description, classification) => ({ name, website, description, classification })

export const competitorSuggestions = {
  athletic: [
    c('Nike', 'nike.com', 'Global athletic footwear, apparel and equipment company', 'direct'),
    c('adidas', 'adidas.com', 'Global sportswear company', 'direct'),
    c('PUMA', 'puma.com', 'Global sportswear company', 'direct'),
    c('New Balance', 'newbalance.com', 'Privately held athletic footwear and apparel company', 'direct'),
    c('On', 'on.com', 'Performance running and sportswear brand', 'emerging'),
    c('lululemon', 'lululemon.com', 'Athletic apparel retailer', 'adjacent'),
  ],
  beverages: [
    c('The Coca-Cola Company', 'coca-colacompany.com', 'Global beverage company', 'direct'),
    c('PepsiCo', 'pepsico.com', 'Global food and beverage company', 'direct'),
    c('Keurig Dr Pepper', 'keurigdrpepper.com', 'Beverage company', 'direct'),
    c('Monster Beverage', 'monsterbevcorp.com', 'Energy drink company', 'adjacent'),
  ],
  'consumer-electronics': [
    c('Apple', 'apple.com', 'Consumer technology company', 'direct'),
    c('Samsung Electronics', 'samsung.com', 'Electronics and technology company', 'direct'),
    c('Sony', 'sony.com', 'Electronics, entertainment and technology company', 'adjacent'),
    c('Xiaomi', 'mi.com', 'Consumer electronics company', 'emerging'),
  ],
  automotive: [
    c('Toyota', 'toyota.com', 'Global automaker', 'direct'),
    c('Volkswagen Group', 'volkswagen-group.com', 'Global automaker', 'direct'),
    c('Ford', 'ford.com', 'Automaker', 'direct'),
    c('Tesla', 'tesla.com', 'Electric vehicle and energy company', 'direct'),
    c('BYD', 'byd.com', 'Electric vehicle and battery company', 'emerging'),
  ],
  'quick-service': [
    c("McDonald's", 'mcdonalds.com', 'Global quick-service restaurant chain', 'direct'),
    c('Burger King', 'bk.com', 'Quick-service restaurant chain', 'direct'),
    c("Wendy's", 'wendys.com', 'Quick-service restaurant chain', 'direct'),
    c('Yum! Brands', 'yum.com', 'Restaurant company (KFC, Taco Bell, Pizza Hut)', 'adjacent'),
  ],
  beauty: [
    c("L'Oréal", 'loreal.com', 'Global beauty company', 'direct'),
    c('The Estée Lauder Companies', 'elcompanies.com', 'Prestige beauty company', 'direct'),
    c('Procter & Gamble', 'pg.com', 'Consumer goods company', 'adjacent'),
    c('Unilever', 'unilever.com', 'Consumer goods company', 'adjacent'),
  ],
  banking: [
    c('JPMorgan Chase', 'jpmorganchase.com', 'Financial services company', 'direct'),
    c('Bank of America', 'bankofamerica.com', 'Financial services company', 'direct'),
    c('Wells Fargo', 'wellsfargo.com', 'Financial services company', 'direct'),
    c('Chime', 'chime.com', 'Consumer financial technology company', 'emerging'),
  ],
  telecom: [
    c('Verizon', 'verizon.com', 'Telecommunications company', 'direct'),
    c('AT&T', 'att.com', 'Telecommunications company', 'direct'),
    c('T-Mobile', 't-mobile.com', 'Wireless network operator', 'direct'),
  ],
}

/* Suggestions for an industry, excluding the client itself. */
export function suggestCompetitors(industryId, clientName = '') {
  const self = clientName.trim().toLowerCase()
  return (competitorSuggestions[industryId] ?? []).filter((s) => s.name.toLowerCase() !== self)
}
