import { ChartFrame, DivergingBars } from '../../components/charts'
import { ExecutiveSummary, Finding, Interpretation, ModuleIntro, ModuleSection, NoIntelligence, QuestionList } from '../../components/intel'
import { Card, CardHeader } from '../../components/ui'
import { competitorActivity, findingsFor, getFinding, interpretationById, interpretationsInScope, isInPeriod } from '../../data/repository'
import { useWorkspace } from '../../hooks/useWorkspace'
import { ActivityBoard } from './ActivityBoard'
import { CampaignTile } from './CampaignTile'
import styles from './CompetitiveIntelligence.module.css'

const RESULTS = ['ci-adidas-q3', 'ci-on-q3', 'ci-puma-q3', 'ci-nb-2025']

const signed = (v) => `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v)}%`

/* Module 02 — Competitive Intelligence. */
export default function CompetitiveIntelligence({ module }) {
  const { client, intelligence: ws, period } = useWorkspace()
  if (!ws) return <NoIntelligence client={client} module={module} />

  const activity = competitorActivity(ws, period)
  const names = Object.fromEntries([['nike', client.name], ...ws.competitors.map((c) => [c.id, c.name])])
  const territories = interpretationsInScope(ws, 'competitive-intelligence').filter((i) => i.territory)
  const summary = interpretationById(ws, 'int-ci-summary')
  const signalFor = (finding) => territories.find((t) => t.findingIds.includes(finding.id))

  const campaigns = findingsFor(ws, { module: module.id }).filter((f) => f.campaign && f.subject !== 'nike')
  const benchmark = findingsFor(ws, { module: module.id, subject: 'nike' }).find((f) => f.campaign)
  const growth = ws.datasets.competitorGrowth

  return (
    <>
      <ModuleIntro module={module} />
      <ExecutiveSummary summary={ws.moduleSummaries[module.id]} />

      {/* 01 — Activity status */}
      <ModuleSection number="01" title="Activity this period" description="Every competitor carries an explicit status" id="ci-activity">
        <ActivityBoard activity={activity} period={period} />
      </ModuleSection>

      {/* 02 — Campaign intelligence */}
      <ModuleSection number="02" title="Campaign intelligence" description="What competitors are saying, and what it signals" id="ci-campaigns">
        <div className={styles.gallery}>
          {campaigns.map((f) => (
            <CampaignTile key={f.id} finding={f} brand={names[f.subject]} signal={signalFor(f)} />
          ))}
        </div>
        {benchmark && (
          <div className={styles.benchmark}>
            <p className={styles.benchmarkLabel}>Nike benchmark</p>
            <CampaignTile finding={benchmark} brand={client.name} />
          </div>
        )}
        <p className={styles.imageNote}>
          Campaign imagery and film are not reproduced in this prototype. Each poster links to the original coverage.
        </p>
      </ModuleSection>

      {/* 03 — Competitive performance */}
      <ModuleSection number="03" title="Competitive performance" description="Latest reported results — periods differ" id="ci-performance">
        <div className={styles.perf}>
          <Card>
            <ChartFrame
              title={growth.title}
              subtitle="Each company’s latest reported period · local-currency growth where reported"
              footnote="Periods and currency bases differ; read as direction, not a like-for-like ranking. New Balance is private and reports annually."
              table={{
                columns: ['Company', 'Growth', 'Basis', 'Period'],
                rows: growth.rows.map((r) => [r.label, signed(r.change), r.basis, r.period]),
              }}
            >
              <DivergingBars
                ariaLabel="Latest reported revenue growth by company"
                format={signed}
                domain={26}
                rows={growth.rows.map((r) => ({
                  id: r.id,
                  label: r.label,
                  sublabel: r.period,
                  value: r.change,
                  emphasis: r.id === 'nike',
                  tooltip: [
                    [signed(r.change), r.basis],
                    [r.period, r.note ?? 'Latest reported'],
                  ],
                }))}
              />
            </ChartFrame>
          </Card>
          <div className={styles.perfFindings}>
            {RESULTS.map((id) => (
              <Finding key={id} finding={getFinding(ws, id)} variant="compact" />
            ))}
          </div>
        </div>
      </ModuleSection>

      {/* 04 — Activity log by competitor */}
      <ModuleSection number="04" title="Competitor activity log" description="Strategic moves, partnerships, athletes and product" id="ci-log">
        <div className={styles.log}>
          {activity.map(({ competitor }) => {
            const items = findingsFor(ws, { module: module.id, subject: competitor.id }).filter((f) => !f.campaign && !RESULTS.includes(f.id))
            const current = items.filter((f) => isInPeriod(f, period))
            const earlier = items.filter((f) => !isInPeriod(f, period))
            return (
              <Card key={competitor.id} className={styles.logCard}>
                <CardHeader title={competitor.name} as="h3" action={<span className={styles.count}>{current.length} in period</span>} />
                {current.length === 0 && <p className={styles.empty}>No items dated in this period.</p>}
                <div className={styles.logList}>
                  {current.map((f) => (
                    <Finding key={f.id} finding={f} variant="compact" />
                  ))}
                </div>
                {earlier.length > 0 && (
                  <details className={styles.earlier}>
                    <summary>Earlier ({earlier.length})</summary>
                    <div className={styles.logList}>
                      {earlier.map((f) => (
                        <Finding key={f.id} finding={f} variant="compact" />
                      ))}
                    </div>
                  </details>
                )}
              </Card>
            )
          })}
        </div>
      </ModuleSection>

      {/* 05 — Strategic implications */}
      <ModuleSection number="05" title="Strategic implications" description="Territories, vulnerabilities and what Grey should watch" id="ci-implications">
        <div className={styles.territories}>
          {territories.map((t) => (
            <Interpretation key={t.id} interpretation={t} fields={['whyItMatters', 'forClient']} />
          ))}
        </div>
        <div className={styles.closing}>
          <Card>
            <Interpretation interpretation={summary} fields={['whyItMatters', 'forClient']} />
          </Card>
          <Card>
            <QuestionList label="What Grey should pay attention to" questions={summary.opportunities} />
            <div className={styles.spacer} />
            <QuestionList questions={summary.questions} />
          </Card>
        </div>
      </ModuleSection>
    </>
  )
}
