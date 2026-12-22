import { CircleDashed } from 'lucide-react'
import { Callout, Card, CardHeader, Eyebrow, StageTag } from '../ui'
import styles from './ModuleSpec.module.css'

/*
 * ModuleSpec — placeholder body for a module page that has not been
 * built: the strategic question, planned outputs and key behavior.
 */
export function ModuleSpec({ module }) {
  return (
    <div className={styles.layout}>
      <Card className={styles.question}>
        <Eyebrow tone="muted">Strategic question</Eyebrow>
        <p className={styles.questionText}>{module.question}</p>
        <div className={styles.status}>
          <StageTag stage={module.stage} />
          <span className={styles.statusText}>
            <CircleDashed size={14} aria-hidden="true" />
            Not yet built — no intelligence is shown for this module.
          </span>
        </div>
      </Card>

      <Card>
        <CardHeader title="Planned outputs" />
        <dl className={styles.outputs}>
          {module.outputs.map(([name, spec]) => (
            <div key={name} className={styles.row}>
              <dt>{name}</dt>
              <dd>{spec}</dd>
            </div>
          ))}
        </dl>
      </Card>

      <Callout label="Key behavior" tone="accent">
        {module.keyBehavior}
      </Callout>
    </div>
  )
}
