import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { ACCESS, EVIDENCE_STATUS, SOURCE_TYPES, VERIFICATION } from '../../data/schema'
import { formatDate } from '../../data/time'
import { getSources } from '../../data/repository'
import { useWorkspace } from '../../hooks/useWorkspace'
import { ConfidenceTag } from '../ui'
import styles from './Evidence.module.css'

/*
 * Evidence — the source trail for a finding. Collapsed, it shows the
 * lead source, its date and confidence; expanded, every source with
 * type, verification, access and excerpt. Links open the original.
 */
export function Evidence({ finding, tone = 'default' }) {
  const { intelligence } = useWorkspace()
  const sources = getSources(intelligence, finding.sourceIds)
  const lead = sources[0]
  if (!lead) return null

  return (
    <details className={`${styles.evidence} ${styles[tone]}`}>
      <summary className={styles.summary}>
        <span className={styles.lead}>
          {lead.publisher}
          <span className={styles.sep}>·</span>
          {formatDate(lead.publishedAt)}
          {sources.length > 1 && <span className={styles.more}>+{sources.length - 1}</span>}
        </span>
        <ConfidenceTag level={finding.confidence} onDark={tone === 'inverse'} />
        <span className={styles.status}>{EVIDENCE_STATUS[finding.evidence]}</span>
        <ChevronDown size={12} className={styles.chev} aria-hidden="true" />
        <span className="sr-only">Show evidence</span>
      </summary>
      <ul className={styles.list}>
        {sources.map((s) => (
          <li key={s.id} className={styles.source}>
            <a href={s.url} target="_blank" rel="noreferrer" className={styles.title}>
              {s.title}
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>
            <p className={styles.meta}>
              {s.publisher} · {SOURCE_TYPES[s.type]} · Published {formatDate(s.publishedAt)} · Retrieved {formatDate(s.retrievedAt)}
            </p>
            <p className={styles.meta}>
              {VERIFICATION[s.verification]}
              {s.access !== 'open' && ` · ${ACCESS[s.access]}`}
            </p>
            <p className={styles.excerpt}>{s.excerpt}</p>
          </li>
        ))}
      </ul>
    </details>
  )
}
