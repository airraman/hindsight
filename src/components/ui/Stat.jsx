import styles from './Stat.module.css'

/* StatGroup — inset strip of headline metrics. */
export function StatGroup({ children }) {
  return <dl className={styles.group}>{children}</dl>
}

/* Value renders above its label (column-reverse keeps dt-before-dd markup). */
export function Stat({ value, label }) {
  return (
    <div className={styles.stat}>
      <dt className={styles.label}>{label}</dt>
      <dd className={styles.value}>{value}</dd>
    </div>
  )
}
