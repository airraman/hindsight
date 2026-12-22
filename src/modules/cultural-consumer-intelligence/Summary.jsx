import { SummaryCard, SummaryLabel, SummaryList } from '../../components/explore/SummaryCard'
import styles from '../../components/explore/SummaryCard.module.css'
import { findingsFor } from '../../data/repository'
import { useWorkspace } from '../../hooks/useWorkspace'

/* Overview card for Cultural & Consumer Intelligence. */
export default function CulturalSummary({ module }) {
  const { intelligence: ws } = useWorkspace()
  const stats = findingsFor(ws, { module: module.id })
    .filter((f) => f.stat)
    .slice(0, 3)
  const share = ws.worthSharing[0]

  return (
    <SummaryCard module={module}>
      <dl className={styles.numbers}>
        {stats.map((f) => (
          <div key={f.id}>
            <dt>{f.stat.label}</dt>
            <dd>{f.stat.value}</dd>
          </div>
        ))}
      </dl>
      <div>
        <SummaryLabel>Key takeaways · synthesis</SummaryLabel>
        <SummaryList items={ws.moduleSummaries[module.id].takeaways} />
      </div>
      {share && (
        <div className={styles.share}>
          <SummaryLabel>Worth sharing</SummaryLabel>
          <p className={styles.shareTitle}>{share.title}</p>
          <p className={styles.question}>{share.pov}</p>
        </div>
      )}
    </SummaryCard>
  )
}
