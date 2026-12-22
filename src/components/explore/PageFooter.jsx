import { getWorkspace } from '../../data/repository'
import { formatDate } from '../../data/time'
import styles from './PageFooter.module.css'

export function PageFooter({ client }) {
  const live = Boolean(getWorkspace(client.id))
  return (
    <footer className={styles.footer}>
      <span className={styles.left}>Hindsight / {client.name}</span>
      {live ? (
        <span>
          Prototype · Facts cite public sources retrieved {formatDate(client.updatedAt)} · Interpretations are illustrative
        </span>
      ) : client.kind === 'demo' ? (
        <span>Demonstration workspace · Research was simulated · No sources accessed or findings generated</span>
      ) : (
        <span>No intelligence compiled for this workspace.</span>
      )}
    </footer>
  )
}
