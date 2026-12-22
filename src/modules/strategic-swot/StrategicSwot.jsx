import { ExecutiveSummary, FindingLink, ModuleIntro, ModuleSection, NoIntelligence } from '../../components/intel'
import { Card, TrendIndicator } from '../../components/ui'
import { getFindings, getSources, swotPoints } from '../../data/repository'
import { formatDate } from '../../data/time'
import { useWorkspace } from '../../hooks/useWorkspace'
import styles from './StrategicSwot.module.css'

const QUADRANTS = [
  { id: 'strengths', title: 'Strengths', axis: 'Internal · helpful' },
  { id: 'weaknesses', title: 'Weaknesses', axis: 'Internal · harmful' },
  { id: 'opportunities', title: 'Opportunities', axis: 'External · helpful' },
  { id: 'threats', title: 'Threats', axis: 'External · harmful' },
]

/* Evidence for a SWOT point: each finding with its lead source and date. */
function PointEvidence({ ws, ids }) {
  return (
    <ul className={styles.evidence}>
      {getFindings(ws, ids).map((f) => {
        const lead = getSources(ws, f.sourceIds)[0]
        return (
          <li key={f.id}>
            <FindingLink finding={f} className={styles.evidenceLink} />
            <span className={styles.evidenceSource}>
              {lead.publisher} · {f.date ? formatDate(f.date) : f.period ?? 'date not captured'}
            </span>
          </li>
        )
      })}
    </ul>
  )
}

function Point({ point, ws }) {
  return (
    <li className={styles.point} id={point.id}>
      <div className={styles.pointTop}>
        <TrendIndicator trend={point.trend} />
        {point.basis === 'extends' && <span className={styles.extends}>Extends beyond the evidence · interpretation</span>}
      </div>
      <p className={styles.statement}>{point.statement}</p>
      <p className={styles.significance}>{point.significance}</p>
      <details className={styles.evidenceWrap}>
        <summary>Supporting evidence ({point.findingIds.length})</summary>
        <PointEvidence ws={ws} ids={point.findingIds} />
      </details>
    </li>
  )
}

/* Module 06 — Strategic SWOT. */
export default function StrategicSwot({ module }) {
  const { client, intelligence: ws } = useWorkspace()
  if (!ws) return <NoIntelligence client={client} module={module} />

  const points = swotPoints(ws)
  const pointById = Object.fromEntries(points.map((p) => [p.id, p]))
  const quadrantTitle = Object.fromEntries(QUADRANTS.map((q) => [q.id, q.title]))
  const { tension, opportunity, risk } = ws.swotTakeaways

  return (
    <>
      <ModuleIntro module={module} />
      <ExecutiveSummary summary={ws.moduleSummaries[module.id]} />

      <ModuleSection number="01" title="What matters most" description="The tension, opportunity and risk the evidence points to" id="sw-takeaways">
        <div className={styles.takeaways}>
          {[
            { ...tension, ids: ws.swotTensions.find((t) => t.id === tension.tensionId).pointIds, tone: 'dark' },
            { ...opportunity, ids: opportunity.pointIds },
            { ...risk, ids: risk.pointIds },
          ].map((t) => (
            <Card key={t.label} tone={t.tone ?? 'default'} className={`${styles.takeaway} ${t.tone ? styles.takeawayDark : ''}`}>
              <p className={styles.takeawayLabel}>{t.label}</p>
              <p className={styles.takeawayText}>{t.text}</p>
              <p className={styles.takeawayRefs}>
                {t.ids.map((id) => (
                  <a key={id} href={`#${id}`}>
                    {quadrantTitle[pointById[id].quadrant]}: {pointById[id].statement}
                  </a>
                ))}
              </p>
            </Card>
          ))}
        </div>
      </ModuleSection>

      <ModuleSection number="02" title="Nike’s strategic position" description="Synthesis · illustrative — every point links to its evidence" id="sw-grid">
        <div className={styles.grid}>
          {QUADRANTS.map((q) => (
            <section key={q.id} className={`${styles.quadrant} ${styles[q.id]}`} aria-labelledby={`q-${q.id}`}>
              <header className={styles.qHead}>
                <h3 id={`q-${q.id}`}>{q.title}</h3>
                <span>{q.axis}</span>
              </header>
              <ol className={styles.points}>
                {ws.swot[q.id].map((p) => (
                  <Point key={p.id} point={p} ws={ws} />
                ))}
              </ol>
            </section>
          ))}
        </div>
      </ModuleSection>

      <ModuleSection number="03" title="Tensions" description="Where the evidence pulls in different directions" id="sw-tensions">
        <div className={styles.tensions}>
          {ws.swotTensions.map((t) => (
            <Card key={t.id} className={styles.tension}>
              <h3 className={styles.tensionTitle}>{t.title}</h3>
              <p className={styles.tensionText}>{t.description}</p>
              <ul className={styles.tensionPoints}>
                {t.pointIds.map((id) => (
                  <li key={id}>
                    <span className={styles.tensionQ}>{quadrantTitle[pointById[id].quadrant]}</span>
                    <a href={`#${id}`}>{pointById[id].statement}</a>
                  </li>
                ))}
              </ul>
              {t.findingIds && (
                <p className={styles.tensionEvidence}>
                  Evidence:{' '}
                  {getFindings(ws, t.findingIds).map((f, i) => (
                    <span key={f.id}>
                      {i > 0 && ' · '}
                      <FindingLink finding={f} />
                    </span>
                  ))}
                </p>
              )}
            </Card>
          ))}
        </div>
      </ModuleSection>
    </>
  )
}
