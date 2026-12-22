import { Link } from 'react-router'
import { Card, CardHeader, ConfidenceTag, Eyebrow, TextLink } from '../../components/ui'
import styles from '../../components/explore/SummaryCard.module.css'
import { getFindings } from '../../data/repository'
import { SIGNAL_HORIZON } from '../../data/schema'
import { useWorkspace } from '../../hooks/useWorkspace'
import { paths } from '../registry'

/* Overview card for the Signal Radar — exactly three priority signals. */
export default function RadarSummary({ module }) {
  const { client, intelligence: ws } = useWorkspace()
  const signals = [...ws.signals].sort((a, b) => a.rank - b.rank).slice(0, 3)
  const to = paths.module(client.id, module.id)

  return (
    <Card tone="dark" className={styles.radarCard}>
      <CardHeader
        title={module.title}
        icon={module.icon}
        ruled={false}
        action={
          <TextLink tone="inverse" to={to}>
            {module.detailLabel}
          </TextLink>
        }
      />
      <ol className={styles.radarList}>
        {signals.map((s) => {
          const evidence = getFindings(ws, s.findingIds)
          return (
            <li key={s.id} className={styles.radarItem}>
              <div className={styles.radarTop}>
                <span className={styles.radarRank}>{String(s.rank).padStart(2, '0')}</span>
                <ConfidenceTag level={s.confidence} onDark />
              </div>
              <Link to={`${to}#${s.id}`} className={styles.radarTitle}>
                {s.title}
              </Link>
              <dl className={styles.radarFields}>
                <div>
                  <dt>Why now</dt>
                  <dd>{s.whyNow}</dd>
                </div>
                <div>
                  <dt>Horizon</dt>
                  <dd>{SIGNAL_HORIZON[s.horizon]}</dd>
                </div>
                <div>
                  <dt>Evidence</dt>
                  <dd>
                    {evidence.length} findings across {new Set(evidence.map((f) => f.module)).size} modules
                  </dd>
                </div>
              </dl>
            </li>
          )
        })}
      </ol>
      <div className={styles.radarFoot}>
        <Eyebrow tone="inverse">Exactly three · selected on significance, evidence, acceleration and breadth, not recency</Eyebrow>
        <span>Hypotheses labelled · interpretation illustrative</span>
      </div>
    </Card>
  )
}
