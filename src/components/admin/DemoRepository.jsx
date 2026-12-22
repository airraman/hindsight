import { FlaskConical } from 'lucide-react'
import { competitorTypeLabel, geographyLabel, historyLabel } from '../../data/admin/simulation'
import { getModule, paths } from '../../modules/registry'
import { formatDate } from '../../data/time'
import { useWorkspace } from '../../hooks/useWorkspace'
import { ActivityStatus, Card, CardHeader, Eyebrow, Tag, TextLink } from '../ui'
import styles from './DemoRepository.module.css'

/*
 * Overview panel for an onboarded demonstration client: the scope and
 * structure of its repository, with no findings. Shown in place of
 * intelligence; the modules below keep their empty states.
 */
export function DemoRepository() {
  const { client, repository } = useWorkspace()
  if (!repository) return null
  const { config, competitors, summary } = repository

  return (
    <Card className={styles.panel}>
      <div className={styles.head}>
        <div>
          <Eyebrow>Demonstration repository</Eyebrow>
          <h2 className={styles.title}>Research structure ready. No findings yet.</h2>
          <p className={styles.text}>
            {client.name} was onboarded through a simulated research run on {formatDate(repository.createdAt?.slice(0, 10))}. No
            sources were accessed and nothing below is intelligence: the repository holds the configured scope and competitor set so
            the workspace can be explored. Each module states its absence until real research is connected.
          </p>
        </div>
        <Tag variant="outline">
          <FlaskConical size={11} aria-hidden="true" /> Simulated
        </Tag>
      </div>

      <div className={styles.grid}>
        <section className={styles.col} aria-labelledby="demo-scope">
          <CardHeader as="h3" title={<span id="demo-scope">Research scope</span>} />
          <dl className={styles.facts}>
            <div>
              <dt>History</dt>
              <dd>{historyLabel(config.historyYears)}</dd>
            </div>
            <div>
              <dt>Geography</dt>
              <dd>{geographyLabel(config.geography)}</dd>
            </div>
            {summary && (
              <div>
                <dt>Periods (illustrative)</dt>
                <dd>
                  {summary.periods.first} – {summary.periods.last}
                </dd>
              </div>
            )}
          </dl>
          <ul className={styles.cats}>
            {repository.categories.map((c) => (
              <li key={c.id} className={c.inScope ? undefined : styles.out}>
                <span>{c.label}</span>
                <span className={styles.modules}>
                  {c.inScope ? c.modules.map((m) => getModule(m)?.title).filter(Boolean).join(', ') : 'Not in scope'}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.col} aria-labelledby="demo-competitors">
          <CardHeader as="h3" title={<span id="demo-competitors">Competitor set · {competitors.length}</span>} />
          {competitors.length ? (
            <ul className={styles.comps}>
              {competitors.map((c) => (
                <li key={c.id}>
                  <div className={styles.compRow}>
                    <span className={styles.compName}>{c.name}</span>
                    <Tag variant="outline">{competitorTypeLabel(c.classification)}</Tag>
                  </div>
                  <ActivityStatus status="insufficient" />
                </li>
              ))}
            </ul>
          ) : (
            <p className={styles.text}>No competitors approved.</p>
          )}
        </section>
      </div>

      {summary && (
        <p className={styles.foot}>
          Illustrative run summary: {summary.sourceCount} sources across {summary.completedCategoryIds.length} categories (not
          accessed). <TextLink to={paths.research(client.id, summary.jobId)}>View research summary</TextLink>
        </p>
      )}
    </Card>
  )
}
