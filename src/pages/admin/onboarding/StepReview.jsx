import { Pencil } from 'lucide-react'
import { Button, Tag } from '../../../components/ui'
import { RESEARCH_CATEGORIES } from '../../../data/admin/options'
import { competitorTypeLabel, geographyLabel, historyLabel, industryLabel, normalizeWebsite } from '../../../data/admin/simulation'
import styles from './Steps.module.css'

function ReviewBlock({ title, step, onEdit, children }) {
  return (
    <section className={styles.review}>
      <header className={styles.reviewHead}>
        <h3 className={styles.subTitle}>{title}</h3>
        <Button variant="ghost" icon={Pencil} onClick={() => onEdit(step)} aria-label={`Edit ${title.toLowerCase()}`}>
          Edit
        </Button>
      </header>
      {children}
    </section>
  )
}

export function StepReview({ draft, onEdit }) {
  const { profile, config } = draft
  const approved = draft.competitors.filter((c) => c.approved)
  const excluded = draft.competitors.length - approved.length

  return (
    <div className={styles.step}>
      <header className={styles.head}>
        <h2 className={styles.title}>Review</h2>
        <p className={styles.lede}>Check the configuration before starting research. Edit any section to change it.</p>
      </header>

      <ReviewBlock title="Company profile" step={0} onEdit={onEdit}>
        <dl className={styles.facts}>
          <div>
            <dt>Company</dt>
            <dd>{profile.name}</dd>
          </div>
          <div>
            <dt>Website</dt>
            <dd className={styles.mono}>{normalizeWebsite(profile.website)}</dd>
          </div>
          <div>
            <dt>Headquarters</dt>
            <dd>{profile.headquarters || 'Not provided'}</dd>
          </div>
          <div>
            <dt>Industry</dt>
            <dd>{profile.industryId ? industryLabel(profile.industryId) : 'Not provided'}</dd>
          </div>
        </dl>
        <p className={styles.reviewText}>{profile.description || 'No business description provided.'}</p>
      </ReviewBlock>

      <ReviewBlock title={`Competitors · ${approved.length}`} step={1} onEdit={onEdit}>
        <ul className={styles.reviewList}>
          {approved.map((c) => (
            <li key={c.id}>
              <span className={styles.reviewName}>{c.name}</span>
              <Tag variant="outline">{competitorTypeLabel(c.classification)}</Tag>
              <span className={styles.mono}>{c.website || 'No website'}</span>
            </li>
          ))}
        </ul>
        {excluded > 0 && (
          <p className={styles.reviewNote}>
            {excluded} proposed competitor{excluded === 1 ? '' : 's'} not approved and will not be researched.
          </p>
        )}
      </ReviewBlock>

      <ReviewBlock title="Research configuration" step={2} onEdit={onEdit}>
        <dl className={styles.facts}>
          <div>
            <dt>Historical coverage</dt>
            <dd>{historyLabel(config.historyYears)}</dd>
          </div>
          <div>
            <dt>Geography</dt>
            <dd>{geographyLabel(config.geography)}</dd>
          </div>
          <div>
            <dt>Categories</dt>
            <dd>
              {config.categoryIds.length} of {RESEARCH_CATEGORIES.length}
            </dd>
          </div>
        </dl>
        <ul className={styles.catList}>
          {RESEARCH_CATEGORIES.map((c) => (
            <li key={c.id} className={config.categoryIds.includes(c.id) ? undefined : styles.catOff}>
              {config.categoryIds.includes(c.id) ? '✓' : '–'} {c.label}
              {!config.categoryIds.includes(c.id) && <span className="sr-only"> (not selected)</span>}
            </li>
          ))}
        </ul>
      </ReviewBlock>
    </div>
  )
}
