import { useState } from 'react'
import { Tooltip } from './ChartFrame'
import styles from './Charts.module.css'

/*
 * ColumnChart — one series over time, emphasis on the latest column.
 * rows: [{ id, label, value, tooltip: [[value, label]], note }]
 * ticks: y-axis values; format: value → string.
 */
export function ColumnChart({ rows, ticks, format, emphasize = rows.length - 1, height = 180, ariaLabel }) {
  const [active, setActive] = useState(null)
  const max = ticks[ticks.length - 1]

  return (
    <div className={styles.columns} style={{ '--plot-h': `${height}px` }} role="img" aria-label={ariaLabel}>
      <div className={styles.plot}>
        {ticks.map((t) => (
          <div key={t} className={styles.grid} style={{ bottom: `${(t / max) * 100}%` }}>
            <span className={styles.tick}>{format(t)}</span>
          </div>
        ))}
        <div className={styles.bars}>
          {rows.map((r, i) => (
            <div
              key={r.id}
              className={styles.slot}
              tabIndex={0}
              onPointerEnter={() => setActive(i)}
              onPointerLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              aria-label={`${r.label}: ${format(r.value)}`}
            >
              {i === emphasize && (
                <span className={styles.capLabel} style={{ bottom: `${(r.value / max) * 100}%` }}>
                  {format(r.value)}
                </span>
              )}
              <span
                className={`${styles.column} ${i === emphasize ? styles.emph : ''} ${active === i ? styles.hover : ''}`}
                style={{ height: `${(r.value / max) * 100}%` }}
              />
            </div>
          ))}
        </div>
        {active !== null && (
          <Tooltip
            x={((active + 0.5) / rows.length) * 100}
            y={-8}
            title={rows[active].note}
            lines={[[format(rows[active].value), rows[active].label], ...(rows[active].tooltip ?? [])]}
          />
        )}
      </div>
      <div className={styles.xLabels}>
        {rows.map((r, i) => (
          <span key={r.id} className={i === emphasize ? styles.xEmph : undefined}>
            {r.label}
          </span>
        ))}
      </div>
    </div>
  )
}
