import styles from './Eyebrow.module.css'

/*
 * Eyebrow — condensed uppercase label used above headlines.
 * Pass an array to render "PART / PART" separators.
 */
export function Eyebrow({ children, tone = 'default', as: Tag = 'p', className = '' }) {
  const parts = Array.isArray(children) ? children : [children]
  return (
    <Tag className={`${styles.eyebrow} ${styles[tone]} ${className}`}>
      {parts.map((part, i) => (
        <span key={i}>
          {i > 0 && <span className={styles.sep} aria-hidden="true">/</span>}
          {part}
        </span>
      ))}
    </Tag>
  )
}
