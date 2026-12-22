/* Number formatting shared by Business Pulse views. */
export const billions = (m) => `$${(m / 1000).toFixed(1)}B`
export const signed = (v) => (v === null || v === undefined ? '—' : `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v)}%`)
