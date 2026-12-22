import styles from './CoverageMeter.module.css'

/* Eight-segment meter: one segment per research category in scope. */
export function CoverageMeter({ coverage }) {
  if (!coverage) return <span className={styles.none}>Not configured</span>
  return (
    <div className={styles.wrap}>
      <span className={styles.meter} role="img" aria-label={`${coverage.covered} of ${coverage.total} research categories`}>
        {coverage.categories.map((c) => (
          <span key={c.id} className={`${styles.seg} ${c.covered ? styles.on : ''}`} title={`${c.label}${c.covered ? '' : ' (not in scope)'}`} />
        ))}
      </span>
      <span className={styles.text}>
        {coverage.covered}/{coverage.total} categories · {coverage.historyYears} yr · {coverage.geography}
      </span>
    </div>
  )
}
