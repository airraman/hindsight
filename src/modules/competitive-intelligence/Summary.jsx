import { SummaryCard, SummaryLabel } from '../../components/explore/SummaryCard'
import styles from '../../components/explore/SummaryCard.module.css'
import { ActivityStatus } from '../../components/ui'
import { competitorActivity, findingsFor, interpretationById, isInPeriod } from '../../data/repository'
import { formatDate } from '../../data/time'
import { Link } from 'react-router'
import { useWorkspace } from '../../hooks/useWorkspace'
import { paths } from '../registry'

/* Overview card for Competitive Intelligence — statuses follow the selected period. */
export default function CompetitiveSummary({ module }) {
  const { client, intelligence: ws, period } = useWorkspace()
  const activity = competitorActivity(ws, period)
  const campaigns = findingsFor(ws, { module: module.id }).filter((f) => f.campaign && f.subject !== 'nike')
  const featured = campaigns.find((f) => isInPeriod(f, period)) ?? campaigns[0]
  const brand = ws.competitors.find((c) => c.id === featured?.subject)?.name
  const question = interpretationById(ws, 'int-ci-summary')?.questions?.[0]

  return (
    <SummaryCard module={module}>
      <div>
        <SummaryLabel>Activity status · {period.label}</SummaryLabel>
        <ul className={styles.statusList}>
          {activity.map(({ competitor, status, items }) => (
            <li key={competitor.id}>
              <strong>{competitor.name}</strong>
              <ActivityStatus status={status} />
              <span className={styles.latest}>{items[0] ? items[0].headline : ''}</span>
            </li>
          ))}
        </ul>
      </div>
      {featured && (
        <div>
          <SummaryLabel>{isInPeriod(featured, period) ? 'Campaign in period' : 'Most recent campaign · outside period'}</SummaryLabel>
          <Link className={styles.feature} to={paths.module(client.id, module.id)}>
            <span className={styles.featureMeta}>
              {brand} · {formatDate(featured.date)}
            </span>
            <span className={styles.featureTitle} style={{ display: 'block' }}>
              {featured.campaign.title}
            </span>
            <span className={styles.featureLine}>{featured.campaign.line}</span>
          </Link>
        </div>
      )}
      {question && (
        <div>
          <SummaryLabel>Question to consider</SummaryLabel>
          <p className={styles.question}>{question}</p>
        </div>
      )}
    </SummaryCard>
  )
}
