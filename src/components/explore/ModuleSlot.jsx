import { useWorkspace } from '../../hooks/useWorkspace'
import { paths } from '../../modules/registry'
import { Card, CardHeader, Eyebrow, StageTag, TextLink } from '../ui'
import styles from './ModuleSlot.module.css'

/*
 * ModuleSlot — the overview's placeholder for a module that has not
 * been built yet. Shows the module's strategic question and the
 * outputs it will carry, and states plainly that it is not live.
 */
export function ModuleSlot({ module }) {
  const { client } = useWorkspace()

  return (
    <Card className={styles.slot}>
      <CardHeader
        title={module.title}
        action={<TextLink to={paths.module(client.id, module.id)}>{module.detailLabel}</TextLink>}
      />
      <Eyebrow tone="muted">Strategic question</Eyebrow>
      <p className={styles.question}>{module.question}</p>

      <ul className={styles.outputs} aria-label="Planned outputs">
        {module.outputs.map(([name]) => (
          <li key={name}>
            <span>{name}</span>
            <span className={styles.pending}>Pending</span>
          </li>
        ))}
      </ul>

      <footer className={styles.footer}>
        <StageTag stage={module.stage} />
        <span className={styles.status}>Module not yet connected · No intelligence shown</span>
      </footer>
    </Card>
  )
}
