import { useState } from 'react'
import { Tooltip } from './ChartFrame'
import styles from './Charts.module.css'

/*
 * DivergingBars — signed change per row around a zero baseline.
 * Negative and positive poles use the validated diverging pair.
 * rows: [{ id, label, value, sublabel, emphasis, tooltip: [[v, l]] }]
 */
export function DivergingBars({ rows, format = (v) => `${v > 0 ? '+' : ''}${v}%`, domain, ariaLabel }) {
  const [active, setActive] = useState(null)
  const max = domain ?? Math.max(...rows.map((r) => Math.abs(r.value)))

  return (
    <div className={styles.diverging} role="img" aria-label={ariaLabel}>
      {rows.map((r, i) => {
        const w = (Math.abs(r.value) / max) * 50
        const neg = r.value < 0
        return (
          <div
            key={r.id}
            className={`${styles.dRow} ${r.emphasis ? styles.dEmph : ''}`}
            tabIndex={0}
            onPointerEnter={() => setActive(i)}
            onPointerLeave={() => setActive(null)}
            onFocus={() => setActive(i)}
            onBlur={() => setActive(null)}
            aria-label={`${r.label}: ${format(r.value)}${r.sublabel ? `, ${r.sublabel}` : ''}`}
          >
            <span className={styles.dLabel}>
              <span>{r.label}</span>
              {r.sublabel && <span className={styles.dSub}>{r.sublabel}</span>}
            </span>
            <span className={styles.dTrack}>
              <span className={styles.dZero} />
              <span
                className={`${styles.dBar} ${neg ? styles.neg : styles.pos} ${active === i ? styles.hover : ''}`}
                style={neg ? { right: '50%', width: `${w}%` } : { left: '50%', width: `${w}%` }}
              />
              <span className={styles.dValue} style={neg ? { right: `calc(50% + ${w}% + 6px)` } : { left: `calc(50% + ${w}% + 6px)` }}>
                {format(r.value)}
              </span>
              {active === i && r.tooltip && <Tooltip x={neg ? 50 - w / 2 : 50 + w / 2} y={-6} lines={r.tooltip} />}
            </span>
          </div>
        )
      })}
    </div>
  )
}
