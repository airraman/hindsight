import { useWorkspace } from '../../hooks/useWorkspace'
import { paths } from '../../modules/registry'
import { formatDate } from '../../data/time'
import { Card, CardHeader, StageTag, TextLink } from '../ui'
import styles from './SummaryCard.module.css'

/*
 * SummaryCard — the overview card of a built module. Frame only: the
 * module's own Summary component supplies the content from its data.
 */
export function SummaryCard({ module, children }) {
  const { client } = useWorkspace()
  return (
    <Card className={styles.card}>
      <CardHeader
        title={module.title}
        action={<TextLink to={paths.module(client.id, module.id)}>{module.detailLabel}</TextLink>}
      />
      <div className={styles.body}>{children}</div>
      <footer className={styles.footer}>
        <StageTag stage={module.stage} />
        <span>Public sources · retrieved {formatDate(client.updatedAt)} · interpretation labelled</span>
      </footer>
    </Card>
  )
}

/* Small shared blocks used by module summaries. */
export function SummaryLabel({ children }) {
  return <p className={styles.label}>{children}</p>
}

export function SummaryList({ items }) {
  return (
    <ul className={styles.list}>
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  )
}

