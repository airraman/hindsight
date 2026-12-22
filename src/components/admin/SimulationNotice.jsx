import { FlaskConical } from 'lucide-react'
import styles from './SimulationNotice.module.css'

/* States plainly that what follows is simulated, not research. */
export function SimulationNotice({ title = 'Simulated research', children }) {
  return (
    <div className={styles.notice} role="note">
      <FlaskConical size={16} aria-hidden="true" className={styles.icon} />
      <p className={styles.text}>
        <strong>{title}.</strong>{' '}
        {children ?? 'This prototype does not search the web, read sources or generate findings. Stages, timings and counts are illustrative.'}
      </p>
    </div>
  )
}
