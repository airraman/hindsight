import styles from './Charts.module.css'

/*
 * MeterList — each row's share of a whole, one hue, values beside.
 * rows: [{ id, label, share (0–1), value, delta }]
 */
export function MeterList({ rows, ariaLabel }) {
  return (
    <ul className={styles.meters} aria-label={ariaLabel}>
      {rows.map((r) => (
        <li key={r.id} className={styles.meter}>
          <span className={styles.mLabel}>{r.label}</span>
          <span className={styles.mTrack} aria-hidden="true">
            <span className={styles.mFill} style={{ width: `${r.share * 100}%` }} />
          </span>
          <span className={styles.mValue}>{r.value}</span>
          <span className={styles.mDelta}>{r.delta}</span>
        </li>
      ))}
    </ul>
  )
}
