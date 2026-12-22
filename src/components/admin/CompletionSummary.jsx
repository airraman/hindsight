import { CircleDashed } from 'lucide-react'
import { RESEARCH_CATEGORIES } from '../../data/admin/options'
import { competitorTypeLabel } from '../../data/admin/simulation'
import { Card, CardHeader, Stat, StatGroup, Tag } from '../ui'
import styles from './CompletionSummary.module.css'

/*
 * Completion summary of a simulated research job. Every figure is a
 * rule-based illustration of what a real run would report; the labels
 * say so wherever a number appears.
 */
export function CompletionSummary({ summary }) {
  const breakdown = summary.competitors.byType
    .filter((t) => t.count)
    .map((t) => `${t.count} ${competitorTypeLabel(t.type).toLowerCase()}`)
    .join(' · ')

  return (
    <div className={styles.wrap}>
      <StatGroup>
        <Stat value={summary.sourceCount} label="Sources (illustrative)" />
        <Stat value={summary.periods.count} label="Quarters covered (illustrative)" />
        <Stat value={summary.competitors.count} label="Competitors onboarded" />
        <Stat value={`${summary.completedCategoryIds.length}/${RESEARCH_CATEGORIES.length}`} label="Categories completed" />
      </StatGroup>
      <p className={styles.caption}>
        Illustrative figures computed from the research configuration. No sources were accessed. Periods:{' '}
        {summary.periods.first} – {summary.periods.last} ({summary.periods.basis.toLowerCase()}).
        {breakdown && ` Competitors: ${breakdown}.`}
      </p>

      <div className={styles.grid}>
        <Card>
          <CardHeader title="Completed research categories" action={<Tag variant="outline">Illustrative</Tag>} />
          <ul className={styles.list}>
            {summary.sourcesByCategory.map((c) => (
              <li key={c.categoryId} className={styles.row}>
                <span>{RESEARCH_CATEGORIES.find((r) => r.id === c.categoryId)?.label}</span>
                <span className={styles.count}>{c.sources} sources</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <CardHeader title="Areas needing further research" />
          <ul className={styles.gaps}>
            {summary.furtherResearch.map((a) => (
              <li key={a.title}>
                <CircleDashed size={14} aria-hidden="true" className={styles.gapIcon} />
                <span>
                  <strong>{a.title}.</strong> {a.text}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  )
}
