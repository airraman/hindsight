import { SummaryCard, SummaryLabel, SummaryList } from '../../components/explore/SummaryCard'
import styles from '../../components/explore/SummaryCard.module.css'
import { useWorkspace } from '../../hooks/useWorkspace'
import { billions } from './format'

/* Overview card for Business Pulse. */
export default function BusinessPulseSummary({ module }) {
  const { intelligence: ws } = useWorkspace()
  const { q2Headline, quarterlyRevenue } = ws.datasets
  const rows = quarterlyRevenue.rows
  const max = Math.max(...rows.map((r) => r.revenue))
  const summary = ws.moduleSummaries[module.id]

  return (
    <SummaryCard module={module}>
      <div>
        <SummaryLabel>{q2Headline.period}</SummaryLabel>
        <dl className={styles.kpis}>
          {q2Headline.kpis.map((k) => (
            <div key={k.id}>
              <dt>
                {k.label} · {k.delta}
              </dt>
              <dd>{k.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <figure className={styles.mini}>
        <figcaption>
          <SummaryLabel>Quarterly revenue · last six quarters</SummaryLabel>
        </figcaption>
        <ol className={styles.miniBars} aria-label="Quarterly revenue, US$ billions">
          {rows.map((r, i) => (
            <li key={r.id} title={`${r.label}: ${billions(r.revenue)}`}>
              <span className={styles.miniValue}>{i === rows.length - 1 || i === 0 ? billions(r.revenue) : ''}</span>
              <span
                className={`${styles.miniBar} ${i === rows.length - 1 ? styles.miniEmph : ''}`}
                style={{ height: `${(r.revenue / max) * 100}%` }}
              />
              <span className={styles.miniLabel}>{r.label}</span>
              <span className="sr-only">{billions(r.revenue)}</span>
            </li>
          ))}
        </ol>
      </figure>
      <div>
        <SummaryLabel>Key takeaways · synthesis</SummaryLabel>
        <SummaryList items={summary.takeaways} />
      </div>
    </SummaryCard>
  )
}
