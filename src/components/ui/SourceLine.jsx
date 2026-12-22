import styles from './SourceLine.module.css'

/*
 * SourceLine — evidence footer for any material claim:
 * "Source · Date · Confidence". Source transparency is a cross-product
 * requirement; every finding should carry one.
 */
export function SourceLine({ items, tone = 'default' }) {
  const parts = items.filter(Boolean)
  return (
    <p className={`${styles.line} ${styles[tone]}`}>
      {parts.map((part, i) => (
        <span key={i}>
          {i > 0 && <span className={styles.sep} aria-hidden="true">·</span>}
          {part}
        </span>
      ))}
    </p>
  )
}
