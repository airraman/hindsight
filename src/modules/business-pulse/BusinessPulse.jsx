import { ColumnChart, ChartFrame, DivergingBars, MeterList } from '../../components/charts'
import { ExecutiveSummary, Finding, Interpretation, ModuleIntro, ModuleSection, NoIntelligence, QuestionList } from '../../components/intel'
import { Card, CardHeader, Eyebrow, Stat, StatGroup } from '../../components/ui'
import { Evidence } from '../../components/intel/Evidence'
import { getFinding, interpretationById } from '../../data/repository'
import { useWorkspace } from '../../hooks/useWorkspace'
import { billions, signed } from './format'
import styles from './BusinessPulse.module.css'

/* Module 01 — Business Pulse. All content comes from the workspace data layers. */
export default function BusinessPulse({ module }) {
  const { client, intelligence: ws } = useWorkspace()
  if (!ws) return <NoIntelligence client={client} module={module} />

  const { quarterlyRevenue, q2Headline, geographyQ2, brandMixQ2, channelsQ2, outlookFY27, fullStrideTargets, statedPosture } = ws.datasets
  const F = (id) => getFinding(ws, id)
  const implications = ['int-bp-shrink-to-grow', 'int-bp-running-bet', 'int-bp-china'].map((id) => interpretationById(ws, id))

  return (
    <>
      <ModuleIntro module={module} />
      <ExecutiveSummary summary={ws.moduleSummaries[module.id]} />

      {/* 01 — Business overview */}
      <ModuleSection number="01" title="Business overview" description={q2Headline.period} id="bp-overview">
        <Card className={styles.headline}>
          <StatGroup>
            {q2Headline.kpis.map((k) => (
              <Stat key={k.id} value={k.value} label={`${k.label} · ${k.delta}`} />
            ))}
          </StatGroup>
          <Finding finding={F('bp-q2-results')} variant="feature" />
        </Card>

        <div className={styles.grid2}>
          <Card>
            <ChartFrame
              title={quarterlyRevenue.title}
              subtitle="Last six quarters · US$ billions · latest quarter highlighted"
              footnote={quarterlyRevenue.footnote}
              table={{
                columns: ['Quarter', 'Revenue', 'YoY (reported)', 'Gross margin'],
                rows: quarterlyRevenue.rows.map((r) => [r.label, billions(r.revenue), signed(r.change), `${r.grossMargin}%${r.note ? '*' : ''}`]),
              }}
            >
              <ColumnChart
                ariaLabel="Quarterly revenue, Q1 FY26 to Q2 FY27"
                rows={quarterlyRevenue.rows.map((r) => ({
                  id: r.id,
                  label: r.label,
                  value: r.revenue,
                  note: r.note,
                  tooltip: [
                    [signed(r.change), 'YoY reported'],
                    [`${r.grossMargin}%`, 'Gross margin'],
                  ],
                }))}
                ticks={[0, 4000, 8000, 12000]}
                format={(v) => (v === 0 ? '0' : billions(v))}
              />
              <dl className={styles.marginStrip} aria-label="Gross margin by quarter">
                <dt>
                  GM<span className="sr-only"> (gross margin)</span>
                </dt>
                {quarterlyRevenue.rows.map((r) => (
                  <dd key={r.id} className={r.note ? styles.flagged : undefined} title={r.note}>
                    {r.grossMargin}%{r.note && '*'}
                  </dd>
                ))}
              </dl>
              <p className={styles.small}>* {quarterlyRevenue.rows.find((r) => r.note)?.note}</p>
            </ChartFrame>
            <Evidence finding={F('bp-margin')} />
          </Card>

          <Card>
            <ChartFrame
              title={geographyQ2.title}
              subtitle="Reported change vs Q2 FY26 · revenue in tooltip and table"
              table={{
                columns: ['Geography', 'Q2 FY27', 'Q2 FY26', 'Reported', 'Currency-neutral'],
                rows: geographyQ2.rows.map((r) => [r.label, billions(r.revenue), billions(r.prior), signed(r.change), signed(r.cn)]),
              }}
            >
              <DivergingBars
                ariaLabel="Revenue change by geography"
                domain={35}
                format={signed}
                rows={geographyQ2.rows.map((r) => ({
                  id: r.id,
                  label: r.label,
                  sublabel: billions(r.revenue),
                  value: r.change,
                  emphasis: r.id === 'gc',
                  tooltip: [
                    [billions(r.revenue), 'Q2 FY27 revenue'],
                    [signed(r.cn), 'Currency-neutral'],
                  ],
                }))}
              />
            </ChartFrame>
            <Finding finding={F('bp-geo')} variant="compact" showObservation={false} />
          </Card>
        </div>

        <div className={styles.grid2}>
          <Card>
            <ChartFrame
              title={brandMixQ2.title}
              subtitle={`Share of NIKE Brand revenue (${billions(brandMixQ2.total)}) · change vs prior year`}
              footnote={brandMixQ2.footnote}
              table={{
                columns: ['Category', 'Q2 FY27', 'Q2 FY26', 'Reported', 'Currency-neutral'],
                rows: brandMixQ2.rows.map((r) => [r.label, billions(r.revenue), billions(r.prior), signed(r.change), signed(r.cn)]),
              }}
            >
              <MeterList
                ariaLabel="NIKE Brand revenue by category"
                rows={brandMixQ2.rows.map((r) => ({
                  id: r.id,
                  label: r.label,
                  share: r.revenue / brandMixQ2.total,
                  value: billions(r.revenue),
                  delta: signed(r.change),
                }))}
              />
            </ChartFrame>
            <Finding finding={F('bp-mix')} variant="compact" showObservation={false} />
          </Card>

          <Card>
            <CardHeader title="Channels & outlook" as="h3" />
            <table className={styles.table}>
              <tbody>
                {channelsQ2.rows.map((r) => (
                  <tr key={r.id}>
                    <th scope="row">{r.label}</th>
                    <td>{r.revenue ? billions(r.revenue) : <span className={styles.na}>Not disclosed</span>}</td>
                    <td>{signed(r.change)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Evidence finding={F('bp-channels')} />
            <Eyebrow className={styles.subhead}>Fiscal 2027 outlook · reaffirmed Dec 17</Eyebrow>
            <dl className={styles.outlook}>
              {outlookFY27.rows.map((r) => (
                <div key={r.label}>
                  <dt>{r.label}</dt>
                  <dd>
                    {r.value}
                    {r.note && <span className={styles.na}> · {r.note}</span>}
                  </dd>
                </div>
              ))}
            </dl>
            <Evidence finding={F('bp-outlook')} />
            <div className={styles.divider} />
            <Finding finding={F('bp-stock')} variant="compact" />
          </Card>
        </div>
      </ModuleSection>

      {/* 02 — Leadership & organization */}
      <ModuleSection number="02" title="Leadership & organization" description="Who is shaping Nike’s direction" id="bp-leadership">
        <div className={styles.leadership}>
          <div className={styles.quotes}>
            {['bp-hill', 'bp-denton'].map((id) => (
              <Card key={id} className={styles.quote}>
                <Finding finding={F(id)} />
              </Card>
            ))}
          </div>
          <Card>
            <CardHeader title="Leadership watch" as="h3" />
            <div className={styles.stack}>
              {['bp-cfo', 'bp-cco', 'bp-pace'].map((id) => (
                <Finding key={id} finding={F(id)} variant="compact" />
              ))}
              <Interpretation interpretation={interpretationById(ws, 'int-bp-leadership')} fields={['whyItMatters', 'forClient']} compact />
            </div>
          </Card>
        </div>
      </ModuleSection>

      {/* 03 — Business developments */}
      <ModuleSection number="03" title="Business developments" description="Strategy, product, distribution and partnerships" id="bp-developments">
        <Card tone="dark" className={styles.targets}>
          <div className={styles.targetsHead}>
            <Eyebrow tone="inverse">Full Stride Ahead · FY31 targets</Eyebrow>
            <span className={styles.targetsNote}>As stated at Investor Day, Nov 17, 2026</span>
          </div>
          <dl className={styles.targetRow}>
            {fullStrideTargets.rows.map((t) => (
              <div key={t.label}>
                <dd>{t.value}</dd>
                <dt>
                  {t.label}
                  <span>{t.note}</span>
                </dt>
              </div>
            ))}
          </dl>
          <ul className={styles.split}>
            {fullStrideTargets.growthSplit.map((g) => (
              <li key={g.label}>
                <span>{g.label}</span>
                <strong>{g.value}</strong>
              </li>
            ))}
          </ul>
          <Evidence finding={F('bp-full-stride')} tone="inverse" />
        </Card>

        <div className={styles.developments}>
          {['bp-race-shoes', 'bp-world-of-race', 'bp-china-reset', 'bp-sportswear-reset', 'bp-acg', 'bp-grassroots', 'bp-tariffs'].map((id) => (
            <Finding key={id} finding={F(id)} />
          ))}
        </div>
      </ModuleSection>

      {/* 04 — Strategic implications */}
      <ModuleSection number="04" title="Strategic implications" description="What the developments mean for Nike — and for Grey" id="bp-implications">
        <div className={styles.posture}>
          {[
            ['Where Nike is investing', statedPosture.investing],
            ['Where Nike is pulling back', statedPosture.pullingBack],
          ].map(([label, items]) => (
            <Card key={label}>
              <CardHeader title={label} as="h3" action={<span className={styles.stated}>Stated by Nike</span>} />
              <ul className={styles.postureList}>
                {items.map((p) => (
                  <li key={p.text}>
                    <a href={`#${p.findingId}`}>{p.text}</a>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
        <div className={styles.implications}>
          {implications.map((int) => (
            <Interpretation key={int.id} interpretation={int} fields={['whyItMatters', 'forClient']} />
          ))}
        </div>
        <Card className={styles.questions}>
          <QuestionList label="Questions Grey should be asking" questions={implications.flatMap((int) => int.questions ?? [])} />
        </Card>
      </ModuleSection>
    </>
  )
}
