import { SummaryCard, SummaryLabel, SummaryList } from '../../components/explore/SummaryCard'
import styles from '../../components/explore/SummaryCard.module.css'
import { findingsFor } from '../../data/repository'
import { useWorkspace } from '../../hooks/useWorkspace'

/* Overview card for Macro Environment & Disruption. */
export default function MacroSummary({ module }) {
  const { intelligence: ws } = useWorkspace()
  const { sourcingFY26 } = ws.datasets
  const vietnam = sourcingFY26.tariffs.find((t) => t.id === 'vietnam')
  const fw = sourcingFY26.footwear.find((r) => r.id === 'vietnam')
  const all = findingsFor(ws, { module: module.id })
  const direct = all.filter((f) => f.impact === 'direct').length

  return (
    <SummaryCard module={module}>
      <div>
        <SummaryLabel>Largest direct exposure · Vietnam</SummaryLabel>
        <dl className={styles.exposure}>
          <dt>{fw.share}%</dt>
          <dd>of NIKE Brand footwear made in Vietnam (FY26)</dd>
          <dt>{vietnam.inForce}</dt>
          <dd>Section 301 tariff in force since Jul 24, 2026</dd>
          <dt>≤35%</dt>
          <dd>proposed Dec 3, 2026 · hearing Jan 25, 2027</dd>
        </dl>
      </div>
      <div>
        <SummaryLabel>
          Key takeaways · synthesis · {direct} of {all.length} developments touch Nike directly
        </SummaryLabel>
        <SummaryList items={ws.moduleSummaries[module.id].takeaways} />
      </div>
    </SummaryCard>
  )
}
