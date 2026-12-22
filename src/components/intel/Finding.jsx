import { isInPeriod } from '../../data/repository'
import { formatDate } from '../../data/time'
import { useWorkspace } from '../../hooks/useWorkspace'
import { Eyebrow } from '../ui'
import { Connections } from './Connections'
import { Evidence } from './Evidence'
import styles from './Finding.module.css'

/*
 * Finding — an observed development (layer 2). Editorial, not a card:
 * category and date, headline, the factual observation, then evidence.
 * `variant`: "feature" | "default" | "compact".
 */
export function Finding({ finding, variant = 'default', children, showObservation = true, showConnections = true }) {
  const { period } = useWorkspace()
  const current = isInPeriod(finding, period)

  return (
    <article className={`${styles.finding} ${styles[variant]}`} id={finding.id}>
      <div className={styles.top}>
        <Eyebrow>{[finding.category, finding.date ? formatDate(finding.date) : finding.period ?? 'Date not captured']}</Eyebrow>
        {current && <span className={styles.current}>In period</span>}
      </div>
      <h4 className={styles.headline}>{finding.headline}</h4>
      {showObservation && <p className={styles.observation}>{finding.observation}</p>}
      {children}
      <Evidence finding={finding} />
      {showConnections && <Connections finding={finding} />}
    </article>
  )
}
