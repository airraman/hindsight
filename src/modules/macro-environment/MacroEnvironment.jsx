import { ChartFrame } from '../../components/charts'
import { ExecutiveSummary, Finding, FindingLink, Interpretation, ModuleIntro, ModuleSection, NoIntelligence, QuestionList } from '../../components/intel'
import { Card, Tag } from '../../components/ui'
import { findingsFor, getFindings, interpretationsInScope } from '../../data/repository'
import { HORIZON, IMPACT } from '../../data/schema'
import { useWorkspace } from '../../hooks/useWorkspace'
import styles from './MacroEnvironment.module.css'

const SECTIONS = [
  { id: 'economic', title: 'Economic environment', description: 'Spending, pricing pressure, currency and major markets' },
  { id: 'technology', title: 'Technology & innovation', description: 'AI commerce and manufacturing change' },
  { id: 'regulatory', title: 'Regulatory & geopolitical', description: 'Trade policy, sourcing and sustainability rules' },
  { id: 'structural', title: 'Structural category shifts', description: 'Participation, retail and the sport–lifestyle balance' },
]

/* Context from other modules that bears on each structural reading. */
const ALSO_RELEVANT = { structural: ['cc-lifestyle', 'cc-running-growth'], economic: ['cc-promo', 'bp-geo'] }

function MacroTags({ finding }) {
  return (
    <p className={styles.tags}>
      <Tag variant={finding.impact === 'direct' ? 'solid' : 'outline'}>{IMPACT[finding.impact]}</Tag>
      <Tag variant="subtle">{HORIZON[finding.horizon]}</Tag>
    </p>
  )
}

/* Exposure map: direct vs context × immediate vs structural. */
function ExposureMap({ findings }) {
  const rows = ['direct', 'contextual']
  const cols = ['immediate', 'structural']
  const sectionTitle = Object.fromEntries(SECTIONS.map((s) => [s.id, s.title]))
  return (
    <Card className={styles.map}>
      <div className={styles.mapGrid} role="table" aria-label="Macro developments by impact and horizon">
        <span role="columnheader" className={styles.corner} />
        {cols.map((c) => (
          <span key={c} role="columnheader" className={styles.colHead}>
            {HORIZON[c]}
          </span>
        ))}
        {rows.map((r) => (
          <div key={r} role="row" className={styles.mapRow}>
            <span role="rowheader" className={styles.rowHead}>
              {IMPACT[r]}
            </span>
            {cols.map((c) => (
              <ul key={c} role="cell" data-col={HORIZON[c]} className={`${styles.cell} ${r === 'direct' ? styles.cellDirect : ''}`}>
                {findings
                  .filter((f) => f.impact === r && f.horizon === c)
                  .map((f) => (
                    <li key={f.id}>
                      <span className={styles.cellSection}>{sectionTitle[f.section]}</span>
                      <FindingLink finding={f} className={styles.cellLink} />
                    </li>
                  ))}
              </ul>
            ))}
          </div>
        ))}
      </div>
      <p className={styles.mapNote}>
        Direct: touches Nike’s own sourcing, costs, channels or results. Context: shapes the category Nike competes in.
      </p>
    </Card>
  )
}

/* Sourcing concentration with the tariff rates that apply. */
function SourcingExposure({ data }) {
  const bar = (rows, label) => (
    <div className={styles.stackRow}>
      <span className={styles.stackLabel}>{label}</span>
      <span className={styles.stack} role="img" aria-label={`${label}: ${rows.map((r) => `${r.label} ${r.share}%`).join(', ')}`}>
        {rows.map((r) => (
          <span
            key={r.id}
            title={`${r.label}: ${r.share}%`}
            className={`${styles.seg} ${r.id === 'vietnam' ? styles.segEmph : ''} ${r.id === 'other' ? styles.segOther : ''}`}
            style={{ width: `${r.share}%` }}
          >
            {r.share >= 12 && (
              <span className={styles.segText}>
                {r.label} {r.share}%
              </span>
            )}
          </span>
        ))}
      </span>
    </div>
  )

  return (
    <Card>
      <ChartFrame
        title={data.title}
        subtitle="Share of NIKE Brand units by country of manufacture · Vietnam highlighted"
        footnote={data.footnote}
        table={{
          columns: ['Country', 'Footwear', 'Apparel', 'Section 301 in force', 'Proposed'],
          rows: [...new Set([...data.footwear, ...data.apparel].map((r) => r.id))].map((id) => {
            const fw = data.footwear.find((r) => r.id === id)
            const ap = data.apparel.find((r) => r.id === id)
            const t = data.tariffs.find((r) => r.id === id)
            return [(fw ?? ap).label, fw ? `${fw.share}%` : '—', ap ? `${ap.share}%` : '—', t?.inForce ?? 'Not verified', t?.proposed ?? '—']
          }),
        }}
      >
        <div className={styles.stacks}>
          {bar(data.footwear, 'Footwear')}
          {bar(data.apparel, 'Apparel')}
        </div>
      </ChartFrame>
      <table className={styles.tariffs}>
        <caption>U.S. tariffs on these countries</caption>
        <thead>
          <tr>
            <th scope="col">Country</th>
            <th scope="col">In force since Jul 24, 2026</th>
            <th scope="col">Proposed Dec 3, 2026</th>
          </tr>
        </thead>
        <tbody>
          {data.tariffs.map((t) => (
            <tr key={t.id}>
              <th scope="row">{t.label}</th>
              <td>{t.inForce ?? <span className={styles.na}>Not verified</span>}</td>
              <td className={t.proposed ? styles.flag : ''}>{t.proposed ?? '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  )
}

/* Module 04 — Macro Environment & Disruption. */
export default function MacroEnvironment({ module }) {
  const { client, intelligence: ws } = useWorkspace()
  if (!ws) return <NoIntelligence client={client} module={module} />

  const all = findingsFor(ws, { module: module.id })
  const readings = interpretationsInScope(ws, module.id)
  const questions = readings.flatMap((r) => r.questions ?? [])

  return (
    <>
      <ModuleIntro module={module} />
      <ExecutiveSummary summary={ws.moduleSummaries[module.id]} />

      <ModuleSection number="01" title="Exposure map" description="What hits Nike directly, and what is category context" id="mx-map">
        <ExposureMap findings={all} />
      </ModuleSection>

      {SECTIONS.map((s, idx) => {
        const items = all.filter((f) => f.section === s.id)
        const reading = readings.find((r) => r.section === s.id)
        const also = getFindings(ws, ALSO_RELEVANT[s.id])
        return (
          <ModuleSection key={s.id} number={String(idx + 2).padStart(2, '0')} title={s.title} description={s.description} id={`mx-${s.id}`}>
            {s.id === 'regulatory' && <SourcingExposure data={ws.datasets.sourcingFY26} />}
            <div className={styles.layout}>
              <div className={styles.findings}>
                {items.map((f) => (
                  <Finding key={f.id} finding={f}>
                    <MacroTags finding={f} />
                  </Finding>
                ))}
              </div>
              <aside className={styles.side}>
                {reading && <Interpretation interpretation={reading} fields={['whyItMatters', 'forClient']} />}
                {also.length > 0 && (
                  <div className={styles.also}>
                    <p className={styles.alsoLabel}>Read with, from other modules</p>
                    <ul>
                      {also.map((f) => (
                        <li key={f.id}>
                          <FindingLink finding={f} />
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </aside>
            </div>
          </ModuleSection>
        )
      })}

      <ModuleSection number="06" title="Questions to consider" description="Drawn from the readings above" id="mx-questions">
        <Card>
          <QuestionList questions={questions} />
        </Card>
      </ModuleSection>
    </>
  )
}
