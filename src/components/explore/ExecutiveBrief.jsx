import { INTERPRETATION_BASIS } from '../../data/schema'
import { Callout, Card, Eyebrow } from '../ui'
import styles from './ExecutiveBrief.module.css'

/*
 * Executive Intelligence Brief — the 2–3 minute read shown on opening
 * a client, with What's Changed alongside. Cross-product requirement.
 */
export function ExecutiveBrief({ client, brief }) {
  if (!brief) {
    return (
      <Card className={styles.brief}>
        <div className={styles.main}>
          <Eyebrow>Executive intelligence brief</Eyebrow>
          <p className={styles.absentTitle}>No brief compiled for this period yet.</p>
          <p className={styles.summary}>
            Intelligence for {client.name} has not been synthesized. The brief will appear here once Business Pulse,
            Competitive Intelligence and Cultural &amp; Consumer Intelligence are connected.
          </p>
        </div>
      </Card>
    )
  }

  return (
    <Card className={styles.brief}>
      <div className={styles.main}>
        <Eyebrow>{['Executive intelligence brief', brief.readTime]}</Eyebrow>
        <h2 className={styles.headline}>{brief.headline}</h2>
        <p className={styles.summary}>{brief.summary}</p>
        <p className={styles.basis}>{INTERPRETATION_BASIS[brief.basis]} · synthesized from Business Pulse, Competitive and Cultural findings</p>
      </div>
      <Callout label="What’s changed" className={styles.changes}>
        <ul>
          {brief.changes.map((c) => (
            <li key={c.text}>
              <span className={styles.changeKind}>{c.label}:</span> {c.text}
            </li>
          ))}
        </ul>
      </Callout>
    </Card>
  )
}
