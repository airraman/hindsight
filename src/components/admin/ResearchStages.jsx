import { Check, Loader2 } from 'lucide-react'
import styles from './ResearchStages.module.css'

const STATE_LABEL = { complete: 'Complete', active: 'In progress', pending: 'Pending' }

/* Overall progress bar plus the nine stages, each complete, active or pending. */
export function ResearchStages({ progress }) {
  return (
    <div className={styles.wrap}>
      <div className={styles.overall}>
        <div className={styles.overallRow}>
          <span className={styles.percent}>{progress.percent}%</span>
          <span className={styles.message} aria-live="polite">
            {progress.done ? 'Repository prepared' : progress.message}
            {!progress.done && <span className={styles.ellipsis} aria-hidden="true">…</span>}
          </span>
        </div>
        <div
          className={styles.bar}
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress.percent}
          aria-label="Overall research progress (simulated)"
        >
          <span className={styles.fill} style={{ width: `${progress.percent}%` }} />
        </div>
      </div>

      <ol className={styles.stages}>
        {progress.stages.map((s, i) => (
          <li key={s.id} className={`${styles.stage} ${styles[s.state]}`}>
            <span className={styles.marker} aria-hidden="true">
              {s.state === 'complete' ? <Check size={13} strokeWidth={3} /> : s.state === 'active' ? <Loader2 size={14} className={styles.spin} /> : i + 1}
            </span>
            <span className={styles.label}>{s.label}</span>
            <span className={styles.state}>{STATE_LABEL[s.state]}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
