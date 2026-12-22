import { SummaryCard, SummaryLabel } from '../../components/explore/SummaryCard'
import styles from '../../components/explore/SummaryCard.module.css'
import { useWorkspace } from '../../hooks/useWorkspace'

const QUADRANTS = [
  ['strengths', 'Strength'],
  ['weaknesses', 'Weakness'],
  ['opportunities', 'Opportunity'],
  ['threats', 'Threat'],
]

/* Overview card for the Strategic SWOT — the takeaway, then the top point per quadrant. */
export default function SwotSummary({ module }) {
  const { intelligence: ws } = useWorkspace()
  const { tension } = ws.swotTakeaways

  return (
    <SummaryCard module={module}>
      <div>
        <SummaryLabel>{tension.label} · synthesis</SummaryLabel>
        <p className={styles.question}>{tension.text}</p>
      </div>
      <dl className={styles.swotMini}>
        {QUADRANTS.map(([q, label]) => (
          <div key={q}>
            <dt>Top {label.toLowerCase()}</dt>
            <dd>{ws.swot[q][0].statement}</dd>
          </div>
        ))}
      </dl>
    </SummaryCard>
  )
}
