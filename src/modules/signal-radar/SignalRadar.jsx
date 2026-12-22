import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { FindingLink, ModuleIntro, ModuleSection, NoIntelligence } from '../../components/intel'
import { Card, ConfidenceTag, Eyebrow } from '../../components/ui'
import { getFindings } from '../../data/repository'
import { INTERPRETATION_BASIS, SIGNAL_CRITERIA, SIGNAL_HORIZON } from '../../data/schema'
import { useWorkspace } from '../../hooks/useWorkspace'
import { getModule } from '../registry'
import styles from './SignalRadar.module.css'

const HORIZONS = ['near', 'medium', 'long']
const LEVEL = { 1: 'Limited', 2: 'Moderate', 3: 'Strong' }

/* The three priorities at a glance, placed on a time-horizon axis. */
function RadarHero({ signals }) {
  return (
    <Card tone="dark" className={styles.hero}>
      <Eyebrow tone="inverse">Three priority signals · as of the latest compiled intelligence</Eyebrow>
      <ol className={styles.heroList}>
        {signals.map((s) => (
          <li key={s.id}>
            <a href={`#${s.id}`} className={styles.heroItem}>
              <span className={styles.heroRank}>{String(s.rank).padStart(2, '0')}</span>
              <span className={styles.heroTitle}>{s.title}</span>
              <span className={styles.heroMeta}>
                {SIGNAL_HORIZON[s.horizon]} <ConfidenceTag level={s.confidence} onDark />
              </span>
            </a>
          </li>
        ))}
      </ol>
      <div className={styles.axis} aria-label="Signals by time horizon">
        {HORIZONS.map((h) => (
          <div key={h} className={styles.axisCol}>
            <span className={styles.axisLabel}>{SIGNAL_HORIZON[h].split(' · ')[0]}</span>
            <span className={styles.axisTrack}>
              {signals
                .filter((s) => s.horizon === h)
                .map((s) => (
                  <a key={s.id} href={`#${s.id}`} className={styles.axisDot} aria-label={`Signal ${s.rank}`}>
                    {s.rank}
                  </a>
                ))}
            </span>
          </div>
        ))}
      </div>
    </Card>
  )
}

/* Evidence grouped by the module it comes from — the cross-module trail. */
function EvidenceTrail({ findings }) {
  const byModule = findings.reduce((acc, f) => ({ ...acc, [f.module]: [...(acc[f.module] ?? []), f] }), {})
  return (
    <div className={styles.trail}>
      {Object.entries(byModule).map(([moduleId, items]) => {
        const m = getModule(moduleId)
        return (
          <div key={moduleId} className={styles.trailGroup}>
            <p className={styles.trailModule}>
              {m.number} {m.title}
            </p>
            <ul>
              {items.map((f) => (
                <li key={f.id}>
                  <FindingLink finding={f} />
                </li>
              ))}
            </ul>
          </div>
        )
      })}
    </div>
  )
}

function SignalDetail({ signal, ws }) {
  const evidence = getFindings(ws, signal.findingIds)
  return (
    <article className={styles.signal} id={signal.id}>
      <header className={styles.signalHead}>
        <span className={styles.rank}>{String(signal.rank).padStart(2, '0')}</span>
        <div>
          <h3 className={styles.signalTitle}>{signal.title}</h3>
          <p className={styles.signalMeta}>
            {SIGNAL_HORIZON[signal.horizon]} · <ConfidenceTag level={signal.confidence} />
          </p>
        </div>
      </header>

      <div className={styles.signalBody}>
        <section className={styles.observed} aria-label="Observed">
          <p className={styles.label}>Observed · summarized from findings</p>
          <p className={styles.observedText}>{signal.observed}</p>
          <p className={styles.label}>Evidence · {evidence.length} findings across {new Set(evidence.map((f) => f.module)).size} modules</p>
          <EvidenceTrail findings={evidence} />
        </section>

        <section className={styles.hypothesis} aria-label="Hypothesis">
          <p className={styles.basis}>{INTERPRETATION_BASIS.illustrative} · hypothesis, not established trend</p>
          <p className={styles.hypothesisText}>{signal.hypothesis}</p>
          <dl className={styles.fields}>
            <div>
              <dt>Why now</dt>
              <dd>{signal.whyNow}</dd>
            </div>
            <div>
              <dt>Strategic implication</dt>
              <dd>{signal.implication}</dd>
            </div>
            <div>
              <dt>Potential inflection</dt>
              <dd>{signal.inflection}</dd>
            </div>
          </dl>
          <div className={styles.watch}>
            <div>
              <p className={styles.watchHead}>
                <ArrowUpRight size={14} aria-hidden="true" /> Would strengthen it
              </p>
              <ul>
                {signal.watchFor.strengthen.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className={styles.watchHead}>
                <ArrowDownRight size={14} aria-hidden="true" /> Would weaken or invalidate it
              </p>
              <ul>
                {signal.watchFor.weaken.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </article>
  )
}

/* Why these three: criteria scored by judgement. */
function SelectionMatrix({ signals }) {
  const keys = Object.keys(SIGNAL_CRITERIA)
  return (
    <Card>
      <p className={styles.basis}>Selection judgement · illustrative</p>
      <div className={styles.matrixWrap}>
        <table className={styles.matrix}>
          <thead>
            <tr>
              <th scope="col">Signal</th>
              {keys.map((k) => (
                <th key={k} scope="col">
                  {SIGNAL_CRITERIA[k]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {signals.map((s) => (
              <tr key={s.id}>
                <th scope="row">
                  <a href={`#${s.id}`}>
                    {String(s.rank).padStart(2, '0')} {s.title}
                  </a>
                </th>
                {keys.map((k) => (
                  <td key={k}>
                    <span className={styles.level} aria-hidden="true">
                      {[1, 2, 3].map((n) => (
                        <span key={n} className={n <= s.criteria[k] ? styles.on : styles.off} />
                      ))}
                    </span>
                    <span className={styles.levelText}>{LEVEL[s.criteria[k]]}</span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={styles.matrixNote}>
        Signals were chosen for significance, evidence, acceleration, challenge to assumptions and breadth across modules, not recency.
      </p>
    </Card>
  )
}

/* Module 05 — Signal & Inflection Point Radar. Always exactly three. */
export default function SignalRadar({ module }) {
  const { client, intelligence: ws } = useWorkspace()
  if (!ws) return <NoIntelligence client={client} module={module} />
  const signals = [...ws.signals].sort((a, b) => a.rank - b.rank).slice(0, 3)

  return (
    <>
      <ModuleIntro module={module} />
      <RadarHero signals={signals} />

      <ModuleSection number="01" title="Priority signals" description="Observed evidence, then the hypothesis it supports" id="sr-signals">
        <div className={styles.signals}>
          {signals.map((s) => (
            <SignalDetail key={s.id} signal={s} ws={ws} />
          ))}
        </div>
      </ModuleSection>

      <ModuleSection number="02" title="Why these three" description="Selection criteria" id="sr-selection">
        <SelectionMatrix signals={signals} />
      </ModuleSection>

      <ModuleSection number="03" title="Considered, not selected" description="Patterns reviewed and set aside, with the reason" id="sr-considered">
        <ul className={styles.considered}>
          {ws.signalsConsidered.map((c) => (
            <li key={c.title}>
              <p className={styles.consideredTitle}>{c.title}</p>
              <p className={styles.consideredReason}>{c.reason}</p>
              <p className={styles.consideredEvidence}>
                Evidence:{' '}
                {getFindings(ws, c.findingIds).map((f, i) => (
                  <span key={f.id}>
                    {i > 0 && ' · '}
                    <FindingLink finding={f} />
                  </span>
                ))}
              </p>
            </li>
          ))}
        </ul>
      </ModuleSection>
    </>
  )
}
