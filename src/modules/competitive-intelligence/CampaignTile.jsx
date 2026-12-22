import { ArrowUpRight } from 'lucide-react'
import { Evidence } from '../../components/intel'
import { getSources } from '../../data/repository'
import { formatDate } from '../../data/time'
import { useWorkspace } from '../../hooks/useWorkspace'
import styles from './CompetitiveIntelligence.module.css'

/*
 * CampaignTile — visual-first campaign intelligence. Campaign imagery is
 * not reproduced; the poster is typographic and links to the original.
 */
export function CampaignTile({ finding, brand, signal }) {
  const { intelligence, period } = useWorkspace()
  const lead = getSources(intelligence, finding.sourceIds)[0]
  const { campaign } = finding
  const current = finding.date >= period.from && finding.date <= period.to

  return (
    <article className={styles.tile} id={finding.id}>
      <a href={lead.url} target="_blank" rel="noreferrer" className={styles.poster} aria-label={`View ${campaign.title} at ${lead.publisher}`}>
        <span className={styles.posterTop}>
          <span>{brand}</span>
          <span>{formatDate(finding.date, { year: false })}</span>
        </span>
        <span className={styles.posterTitle}>{campaign.title}</span>
        <span className={styles.posterLine}>{campaign.line}</span>
        <span className={styles.posterCta}>
          View at source <ArrowUpRight size={12} aria-hidden="true" />
        </span>
      </a>
      <div className={styles.tileBody}>
        <p className={styles.tileMeta}>
          {campaign.format} · {campaign.market}
          {current && <span className={styles.inPeriod}>In period</span>}
        </p>
        <h4 className={styles.tileHeadline}>{finding.headline}</h4>
        <p className={styles.tileLabel}>What it communicates</p>
        <p className={styles.tileText}>{finding.observation}</p>
        {signal && (
          <>
            <p className={`${styles.tileLabel} ${styles.interp}`}>Positioning signal · interpretation</p>
            <p className={styles.tileSignal}>{signal.whyItMatters}</p>
          </>
        )}
        <Evidence finding={finding} />
      </div>
    </article>
  )
}
