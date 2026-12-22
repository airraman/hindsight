import { ChartLine } from 'lucide-react'
import { agency } from '../../data/user'
import styles from './Brand.module.css'

/* Hindsight product mark — sidebar. */
export function ProductMark() {
  return (
    <span className={styles.product}>
      <span className={styles.productIcon} aria-hidden="true">
        <ChartLine size={18} strokeWidth={2.25} />
      </span>
      <span className={styles.productName}>Hindsight</span>
    </span>
  )
}

/* Agency wordmark — top bar. Energetic Red only, per identity rules. */
export function AgencyMark() {
  return (
    <span className={styles.agency} role="img" aria-label={agency.name}>
      {agency.wordmark}
    </span>
  )
}
