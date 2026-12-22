import { Link } from 'react-router'
import { ExecutiveSummary, FindingLink, ModuleIntro, ModuleSection, NoIntelligence } from '../../components/intel'
import { ActionTag, Card, ConfidenceTag, Tag } from '../../components/ui'
import { getFinding, getFindings, getSources, swotPoints } from '../../data/repository'
import { OPPORTUNITY_BASIS, OPPORTUNITY_CATEGORIES } from '../../data/schema'
import { useWorkspace } from '../../hooks/useWorkspace'
import { paths } from '../registry'
import styles from './AgencyOpportunities.module.css'

const QUADRANT_LABEL = { strengths: 'Strength', weaknesses: 'Weakness', opportunities: 'Opportunity', threats: 'Threat' }
const HORIZON_LABEL = { immediate: 'Immediate', 'longer-term': 'Longer-term' }

/* Board: category × horizon, so the mix of now and later is visible at once. */
function OpportunityBoard({ opportunities }) {
  return (
    <Card>
      <div className={styles.board} role="table" aria-label="Opportunities by category and horizon">
        <span role="columnheader" />
        {Object.keys(HORIZON_LABEL).map((h) => (
          <span key={h} role="columnheader" className={styles.colHead}>
            {HORIZON_LABEL[h]}
          </span>
        ))}
        {Object.entries(OPPORTUNITY_CATEGORIES).map(([id, c]) => (
          <div key={id} role="row" className={styles.boardRow}>
            <span role="rowheader" className={styles.rowHead}>
              <ActionTag type={id} />
              <span>{c.description}</span>
            </span>
            {Object.keys(HORIZON_LABEL).map((h) => (
              <ul key={h} role="cell" data-col={HORIZON_LABEL[h]} className={styles.cell}>
                {opportunities.filter((o) => o.category === id && o.horizon === h).length === 0 && <li className={styles.empty}>None identified</li>}
                {opportunities
                  .filter((o) => o.category === id && o.horizon === h)
                  .map((o) => (
                    <li key={o.id}>
                      <a href={`#${o.id}`}>{o.headline}</a>
                      <span className={o.basis === 'hypothesis' ? styles.hyp : styles.ev}>{OPPORTUNITY_BASIS[o.basis]}</span>
                    </li>
                  ))}
              </ul>
            ))}
          </div>
        ))}
      </div>
    </Card>
  )
}

function Opportunity({ op, ws, clientId }) {
  const evidence = getFindings(ws, op.findingIds)
  const signals = ws.signals.filter((s) => op.signalIds.includes(s.id))
  const points = swotPoints(ws).filter((p) => op.swotIds.includes(p.id))

  return (
    <article className={styles.op} id={op.id}>
      <header className={styles.opHead}>
        <div className={styles.opTags}>
          <ActionTag type={op.category} />
          <Tag variant={op.basis === 'hypothesis' ? 'outline' : 'solid'}>{OPPORTUNITY_BASIS[op.basis]}</Tag>
          <ConfidenceTag level={op.confidence} />
        </div>
        <h3 className={styles.opTitle}>{op.headline}</h3>
        <p className={styles.timing}>{op.timing}</p>
      </header>

      <div className={styles.opBody}>
        <dl className={styles.fields}>
          <div className={styles.fact}>
            <dt>Trigger · observed</dt>
            <dd>
              {op.trigger.text}
              <span className={styles.inline}>
                {op.trigger.findingIds.map((id, i) => (
                  <span key={id}>
                    {i > 0 && ' · '}
                    <FindingLink finding={getFinding(ws, id)} />
                  </span>
                ))}
              </span>
            </dd>
          </div>
          <div className={styles.interp}>
            <dt>Strategic rationale · interpretation</dt>
            <dd>{op.rationale}</dd>
          </div>
          <div className={styles.interp}>
            <dt>Potential agency response · illustrative</dt>
            <dd>{op.response}</dd>
          </div>
          {op.indicators && (
            <div>
              <dt>Indicators that would trigger action</dt>
              <dd>
                <ul className={styles.bullets}>
                  {op.indicators.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </dd>
            </div>
          )}
          <div>
            <dt>Relevant capabilities</dt>
            <dd className={styles.caps}>
              {op.capabilities.map((c) => (
                <Tag key={c} variant="subtle">
                  {c}
                </Tag>
              ))}
            </dd>
          </div>
        </dl>

        <aside className={styles.trail}>
          <p className={styles.trailLabel}>Supporting evidence</p>
          <ul>
            {evidence.map((f) => {
              const lead = getSources(ws, f.sourceIds)[0]
              return (
                <li key={f.id}>
                  <FindingLink finding={f} />
                  <span>{lead.publisher}</span>
                </li>
              )
            })}
          </ul>
          {(signals.length > 0 || points.length > 0) && (
            <>
              <p className={styles.trailLabel}>Connected synthesis</p>
              <ul>
                {signals.map((s) => (
                  <li key={s.id}>
                    <Link to={`${paths.module(clientId, 'signal-radar')}#${s.id}`}>Signal {s.rank}: {s.title}</Link>
                  </li>
                ))}
                {points.map((p) => (
                  <li key={p.id}>
                    <Link to={`${paths.module(clientId, 'strategic-swot')}#${p.id}`}>
                      SWOT · {QUADRANT_LABEL[p.quadrant]}: {p.statement}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </aside>
      </div>
    </article>
  )
}

/* Module 07 — Agency Opportunities. */
export default function AgencyOpportunities({ module }) {
  const { client, intelligence: ws } = useWorkspace()
  if (!ws) return <NoIntelligence client={client} module={module} />
  const ops = ws.opportunities

  return (
    <>
      <ModuleIntro module={module} />
      <ExecutiveSummary summary={ws.moduleSummaries[module.id]} />

      <ModuleSection number="01" title="Opportunity board" description="A short list, by category and timing" id="ao-board">
        <OpportunityBoard opportunities={ops} />
      </ModuleSection>

      {Object.entries(OPPORTUNITY_CATEGORIES).map(([id, c], idx) => (
        <ModuleSection key={id} number={String(idx + 2).padStart(2, '0')} title={c.label} description={c.description} id={`ao-${id}`}>
          <div className={styles.ops}>
            {ops
              .filter((o) => o.category === id)
              .map((o) => (
                <Opportunity key={o.id} op={o} ws={ws} clientId={client.id} />
              ))}
          </div>
        </ModuleSection>
      ))}

      <ModuleSection number="05" title="Reviewed, no response needed" description="Not every development calls for the agency" id="ao-none">
        <ul className={styles.none}>
          {ws.noResponseNeeded.map((n) => (
            <li key={n.findingId}>
              <FindingLink finding={getFinding(ws, n.findingId)} />
              <span>{n.reason}</span>
            </li>
          ))}
        </ul>
      </ModuleSection>
    </>
  )
}
