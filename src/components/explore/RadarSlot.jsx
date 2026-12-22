import { useWorkspace } from '../../hooks/useWorkspace'
import { paths } from '../../modules/registry'
import { Card, CardHeader, Eyebrow, TextLink } from '../ui'
import styles from './RadarSlot.module.css'

/*
 * RadarSlot — dark placeholder for the Signal & Inflection Point Radar.
 * Holds exactly three positions: the brief caps the radar at three.
 */
export function RadarSlot({ module }) {
  const { client } = useWorkspace()

  return (
    <Card tone="dark" className={styles.radar}>
      <CardHeader
        title={module.title}
        icon={module.icon}
        ruled={false}
        action={
          <TextLink tone="inverse" to={paths.module(client.id, module.id)}>
            {module.detailLabel}
          </TextLink>
        }
      />
      <ol className={styles.signals}>
        {['01', '02', '03'].map((n) => (
          <li key={n} className={styles.signal}>
            <div className={styles.signalTop}>
              <span className={styles.number}>{n}</span>
              <span className={styles.confidence}>Confidence pending</span>
            </div>
            <p className={styles.title}>Signal not yet identified</p>
            <dl className={styles.fields}>
              {['Signal', 'Implication', 'Why now', 'Evidence'].map((f) => (
                <div key={f}>
                  <dt>{f}</dt>
                  <dd aria-label="Pending">—</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ol>
      <Eyebrow tone="inverse" className={styles.note}>
        Maximum three findings · ranked by relevance, evidence, magnitude, novelty and urgency
      </Eyebrow>
    </Card>
  )
}
