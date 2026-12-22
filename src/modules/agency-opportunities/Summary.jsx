import { SummaryCard, SummaryLabel } from '../../components/explore/SummaryCard'
import styles from '../../components/explore/SummaryCard.module.css'
import { ActionTag } from '../../components/ui'
import { OPPORTUNITY_BASIS, OPPORTUNITY_CATEGORIES } from '../../data/schema'
import { useWorkspace } from '../../hooks/useWorkspace'

/* Overview card for Agency Opportunities — the most relevant opportunity first. */
export default function OpportunitiesSummary({ module }) {
  const { intelligence: ws } = useWorkspace()
  const ops = ws.opportunities
  const lead = ops.find((o) => o.category === 'brief-in' && o.basis === 'evidence') ?? ops[0]

  return (
    <SummaryCard module={module}>
      <div className={styles.opFeature}>
        <SummaryLabel>Most relevant now · {OPPORTUNITY_BASIS[lead.basis].toLowerCase()}</SummaryLabel>
        <ActionTag type={lead.category} />
        <p className={styles.opTitle}>{lead.headline}</p>
        <p className={styles.opText}>{lead.rationale}</p>
      </div>
      <div className={styles.opCounts}>
        {Object.entries(OPPORTUNITY_CATEGORIES).map(([id, c]) => (
          <span key={id}>
            <strong>{ops.filter((o) => o.category === id).length}</strong>
            {c.label}
          </span>
        ))}
      </div>
    </SummaryCard>
  )
}
