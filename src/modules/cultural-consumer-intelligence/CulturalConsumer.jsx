import { ArrowUpRight, Send } from 'lucide-react'
import { ExecutiveSummary, Finding, Interpretation, ModuleIntro, ModuleSection, NoIntelligence, QuestionList } from '../../components/intel'
import { Card, Eyebrow } from '../../components/ui'
import { INTERPRETATION_BASIS } from '../../data/schema'
import { findingsFor, getSources, interpretationsFor, interpretationsInScope } from '../../data/repository'
import { formatDate } from '../../data/time'
import { useWorkspace } from '../../hooks/useWorkspace'
import styles from './CulturalConsumer.module.css'

const SECTIONS = [
  { id: 'consumer', title: 'Consumer behavior', description: 'Purchasing, value perceptions and expectations' },
  { id: 'community', title: 'Community & participation', description: 'How people train, and with whom' },
  { id: 'culture', title: 'Culture & sport', description: 'Moments and audiences shaping attention' },
  { id: 'category', title: 'Category signals', description: 'What runners choose, and what is cooling' },
]

/* One signal: the observed fact (with its stat) beside its labelled interpretation. */
function Signal({ finding, interpretation, related = [] }) {
  return (
    <div className={styles.signal}>
      <div className={styles.fact}>
        {finding.stat && (
          <p className={styles.stat}>
            <span className={styles.statValue}>{finding.stat.value}</span>
            <span className={styles.statLabel}>{finding.stat.label}</span>
          </p>
        )}
        <Finding finding={finding} />
      </div>
      {interpretation && (
        <div className={styles.reading}>
          <Interpretation interpretation={interpretation} fields={['whyItMatters', 'forClient']} showBasedOn={false} compact />
          <QuestionList label="Question to consider" questions={interpretation.questions} />
        </div>
      )}
      {!interpretation && related.length > 0 && (
        <p className={styles.related}>
          Supports the readings of{' '}
          {related.map((r, i) => (
            <span key={r.id}>
              {i > 0 && ' and '}
              <a href={`#${r.findingIds[0]}`}>{r.anchor}</a>
            </span>
          ))}
          .
        </p>
      )}
    </div>
  )
}

/* Module 03 — Cultural & Consumer Intelligence. */
export default function CulturalConsumer({ module }) {
  const { client, intelligence: ws } = useWorkspace()
  if (!ws) return <NoIntelligence client={client} module={module} />

  const all = findingsFor(ws, { module: module.id })
  const stats = all.filter((f) => f.stat)
  const readingFor = (f) => interpretationsFor(ws, [f.id]).find((i) => i.scope === module.id && i.findingIds[0] === f.id)
  const relatedFor = (f) =>
    interpretationsFor(ws, [f.id])
      .filter((i) => i.scope === module.id && i.findingIds[0] !== f.id)
      .map((i) => ({ ...i, anchor: all.find((g) => g.id === i.findingIds[0])?.headline }))
  const questions = interpretationsInScope(ws, module.id).flatMap((i) => i.questions ?? [])

  return (
    <>
      <ModuleIntro module={module} />
      <ExecutiveSummary summary={ws.moduleSummaries[module.id]} />

      <Card className={styles.numbers} aria-label="Signals in numbers">
        <Eyebrow>Signals in numbers · verified sources</Eyebrow>
        <ul className={styles.numberList}>
          {stats.map((f) => (
            <li key={f.id}>
              <a href={`#${f.id}`}>
                <span className={styles.numberValue}>{f.stat.value}</span>
                <span className={styles.numberLabel}>{f.stat.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </Card>

      {SECTIONS.map((s, idx) => {
        const items = all.filter((f) => f.section === s.id)
        if (!items.length) return null
        return (
          <ModuleSection key={s.id} number={String(idx + 1).padStart(2, '0')} title={s.title} description={s.description} id={`cc-${s.id}`}>
            <div className={styles.signals}>
              {items.map((f) => (
                <Signal key={f.id} finding={f} interpretation={readingFor(f)} related={relatedFor(f)} />
              ))}
            </div>
          </ModuleSection>
        )
      })}

      <ModuleSection number="05" title="Worth sharing" description="Material a strategist could send to the client" id="cc-worth-sharing">
        <div className={styles.sharing}>
          {ws.worthSharing.map((w) => {
            const source = getSources(ws, [w.sourceId])[0]
            return (
              <Card key={w.id} tone="dark" className={styles.share}>
                <div className={styles.shareHead}>
                  <Send size={16} aria-hidden="true" />
                  <h3 className={styles.shareTitle}>{w.title}</h3>
                </div>
                <dl className={styles.shareFields}>
                  <div>
                    <dt>What happened · fact</dt>
                    <dd>{w.whatHappened}</dd>
                  </div>
                  <div>
                    <dt>Why {client.name} should care · interpretation</dt>
                    <dd>{w.whyCare}</dd>
                  </div>
                  <div className={styles.pov}>
                    <dt>Suggested point of view · {INTERPRETATION_BASIS[w.basis].toLowerCase()}</dt>
                    <dd>{w.pov}</dd>
                  </div>
                </dl>
                <a href={source.url} target="_blank" rel="noreferrer" className={styles.shareLink}>
                  {source.publisher} · {source.publishedAt ? formatDate(source.publishedAt) : 'date not captured'} <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              </Card>
            )
          })}
        </div>
      </ModuleSection>

      <ModuleSection number="06" title="Questions to consider" description="Drawn from the interpretations above" id="cc-questions">
        <Card>
          <QuestionList questions={questions} />
        </Card>
      </ModuleSection>
    </>
  )
}
