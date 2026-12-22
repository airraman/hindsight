import { CircleDashed } from 'lucide-react'
import { getFindings } from '../../data/repository'
import { useWorkspace } from '../../hooks/useWorkspace'
import { Eyebrow, SectionHeader } from '../ui'
import { FindingLink } from './FindingLink'
import styles from './ModuleLayout.module.css'

/*
 * Shared module hierarchy:
 *   intro → executive summary → sections of findings → implications → questions
 * Modules compose these; the order is the same everywhere.
 */

export function ModuleIntro({ module }) {
  const { period } = useWorkspace()
  return (
    <div className={styles.intro}>
      <p className={styles.introText}>{module.intro}</p>
      <dl className={styles.introMeta}>
        <div>
          <dt>Strategic question</dt>
          <dd>{module.question}</dd>
        </div>
        <div>
          <dt>Reporting period</dt>
          <dd>
            {period.label} <span className={styles.muted}>· {period.description}</span>
          </dd>
        </div>
      </dl>
    </div>
  )
}

/* The most important takeaways — interpretive synthesis, labelled as such. */
export function ExecutiveSummary({ summary }) {
  const { intelligence } = useWorkspace()
  if (!summary) return null
  const evidence = getFindings(intelligence, summary.findingIds)
  return (
    <section className={styles.summary} aria-label="Executive summary">
      <div className={styles.summaryHead}>
        <Eyebrow>Executive summary</Eyebrow>
        <span className={styles.basis}>Synthesis · illustrative</span>
      </div>
      <ol className={styles.takeaways}>
        {summary.takeaways.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ol>
      <p className={styles.summaryEvidence}>
        Drawn from{' '}
        {evidence.map((f, i) => (
          <span key={f.id}>
            {i > 0 && ' · '}
            <FindingLink finding={f} />
          </span>
        ))}
      </p>
    </section>
  )
}

/* A titled section within a module. */
export function ModuleSection({ number, title, description, children, id }) {
  return (
    <section className={styles.section} aria-labelledby={id}>
      <SectionHeader number={number} title={title} description={description} as="h2" id={id} />
      {children}
    </section>
  )
}

/* Explicit absence for clients without compiled intelligence. */
export function NoIntelligence({ client, module }) {
  return (
    <div className={styles.absent}>
      <CircleDashed size={18} aria-hidden="true" />
      <div>
        <p className={styles.absentTitle}>No intelligence compiled for {client.name}.</p>
        <p className={styles.absentText}>
          {client.kind === 'demo'
            ? `This is a demonstration workspace: research was simulated, so ${module.title} has no sources or findings. Nothing is shown rather than invented.`
            : `${module.title} has no sources or findings for this workspace yet. Nothing is shown rather than guessed.`}
        </p>
      </div>
    </div>
  )
}
