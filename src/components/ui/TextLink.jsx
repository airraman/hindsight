import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import styles from './TextLink.module.css'

/*
 * TextLink — underlined, compact link with an arrow badge. Used for
 * "Business detail ↗" style drill-downs and source links.
 * Internal routes use `to`; external sources use `href`.
 */
export function TextLink({ to, href, children, arrow = true, tone = 'default', className = '' }) {
  const cls = `${styles.link} ${styles[tone]} ${className}`
  const content = (
    <>
      <span className={styles.label}>{children}</span>
      {arrow && (
        <span className={styles.badge} aria-hidden="true">
          <ArrowUpRight size={10} strokeWidth={2.5} />
        </span>
      )}
    </>
  )
  if (href) {
    return (
      <a className={cls} href={href} target="_blank" rel="noreferrer">
        {content}
      </a>
    )
  }
  return (
    <Link className={cls} to={to}>
      {content}
    </Link>
  )
}
