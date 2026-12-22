import { Link2 } from 'lucide-react'
import { relatedFindings } from '../../data/repository'
import { RELATION_TYPES } from '../../data/schema'
import { useWorkspace } from '../../hooks/useWorkspace'
import { getModule } from '../../modules/registry'
import { FindingLink } from './FindingLink'
import styles from './Connections.module.css'

/*
 * Connections — cross-module links for a finding. The link and its
 * rationale are interpretation, so they are labelled and collapsed by
 * default; the related finding opens in its own module.
 */
export function Connections({ finding, tone = 'default' }) {
  const { intelligence } = useWorkspace()
  const related = relatedFindings(intelligence, finding.id)
  if (!related.length) return null

  return (
    <details className={`${styles.connections} ${styles[tone]}`}>
      <summary className={styles.summary}>
        <Link2 size={12} aria-hidden="true" />
        Connected intelligence <span className={styles.count}>{related.length}</span>
      </summary>
      <ul className={styles.list}>
        {related.map((r) => (
          <li key={r.id}>
            <p className={styles.meta}>
              {RELATION_TYPES[r.type]} · {getModule(r.finding.module)?.title}
            </p>
            <FindingLink finding={r.finding} className={styles.link} />
            <p className={styles.rationale}>
              <span className={styles.basis}>Connection · interpretation</span> {r.rationale}
            </p>
          </li>
        ))}
      </ul>
    </details>
  )
}
