import { Eyebrow } from './Eyebrow'
import styles from './Callout.module.css'

/*
 * Callout — inset panel for prompts that sit beside the evidence:
 * "What's changed", "Ask the client", "Worth sharing", guardrails.
 */
export function Callout({ label, children, tone = 'default', className = '' }) {
  return (
    <aside className={`${styles.callout} ${styles[tone]} ${className}`}>
      {label && <Eyebrow className={styles.label}>{label}</Eyebrow>}
      <div className={styles.body}>{children}</div>
    </aside>
  )
}
