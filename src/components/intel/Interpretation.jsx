import { INTERPRETATION_BASIS } from '../../data/schema'
import { getFindings } from '../../data/repository'
import { useWorkspace } from '../../hooks/useWorkspace'
import { FindingLink } from './FindingLink'
import styles from './Interpretation.module.css'

/*
 * Interpretation (layer 3) — visually distinct from findings: a ruled
 * aside, labelled with its basis, ending with the findings it rests on
 * so the reasoning can be inspected.
 */
export function Interpretation({ interpretation, fields = ['whyItMatters', 'forClient', 'forCategory'], showBasedOn = true, compact = false }) {
  const { intelligence, client } = useWorkspace()
  const basedOn = getFindings(intelligence, interpretation.findingIds)
  const labels = { whyItMatters: 'Why it matters', forClient: `For ${client.name}`, forCategory: 'For the category' }

  return (
    <aside className={`${styles.block} ${compact ? styles.compact : ''}`}>
      <p className={styles.basis}>{INTERPRETATION_BASIS[interpretation.basis]}</p>
      {interpretation.territory && <p className={styles.territory}>{interpretation.territory}</p>}
      <dl className={styles.fields}>
        {fields
          .filter((k) => interpretation[k])
          .map((k) => (
            <div key={k}>
              <dt>{labels[k]}</dt>
              <dd>{interpretation[k]}</dd>
            </div>
          ))}
      </dl>
      {showBasedOn && basedOn.length > 0 && (
        <p className={styles.basedOn}>
          Based on{' '}
          {basedOn.map((f, idx) => (
            <span key={f.id}>
              {idx > 0 && ', '}
              <FindingLink finding={f} />
            </span>
          ))}
        </p>
      )}
    </aside>
  )
}

/* Questions to consider — numbered, plain. */
export function QuestionList({ questions, label = 'Questions to consider' }) {
  if (!questions?.length) return null
  return (
    <div className={styles.questions}>
      <p className={styles.basis}>{label}</p>
      <ol>
        {questions.map((q) => (
          <li key={q}>{q}</li>
        ))}
      </ol>
    </div>
  )
}
