import { CircleDashed, Minus, TrendingDown, TrendingUp } from 'lucide-react'
import { STAGES } from '../../modules/registry'
import styles from './Status.module.css'

/*
 * Status indicators. Meaning is always carried by the text label;
 * color and glyphs reinforce it, never replace it.
 */

/* Tag — condensed uppercase chip. `variant`: solid | accent | outline | subtle | dark */
export function Tag({ children, variant = 'subtle', className = '' }) {
  return <span className={`${styles.tag} ${styles[variant]} ${className}`}>{children}</span>
}

/* Evidence strength — high | medium | low. Use `onDark` inside dark panels. */
const CONFIDENCE_LABELS = { high: 'High confidence', medium: 'Medium confidence', low: 'Low confidence' }
export function ConfidenceTag({ level, onDark = false }) {
  return <Tag variant={onDark ? 'dark' : 'subtle'}>{CONFIDENCE_LABELS[level]}</Tag>
}

/*
 * Competitor activity status — required for every competitor in the
 * reporting period so an empty feed is never ambiguous.
 * new | none | insufficient
 */
const ACTIVITY_LABELS = {
  new: 'New activity identified',
  none: 'No significant new activity identified',
  insufficient: 'Insufficient information available',
}
export function ActivityStatus({ status }) {
  return (
    <span className={`${styles.activity} ${styles[`activity_${status}`]}`}>
      <span className={styles.dot} aria-hidden="true" />
      {ACTIVITY_LABELS[status]}
    </span>
  )
}

/* SWOT direction — improving | stable | deteriorating | unclear */
const TREND = {
  improving: { label: 'Improving', icon: TrendingUp },
  stable: { label: 'Stable', icon: Minus },
  deteriorating: { label: 'Deteriorating', icon: TrendingDown },
  unclear: { label: 'Trend not established', icon: CircleDashed },
}
export function TrendIndicator({ trend }) {
  const { label, icon: Icon } = TREND[trend]
  return (
    <span className={`${styles.trend} ${styles[`trend_${trend}`]}`}>
      <Icon size={12} strokeWidth={2.25} aria-hidden="true" />
      {label}
    </span>
  )
}

/* Agency action category — brief-in | recommend | radar */
const ACTIONS = {
  'brief-in': { label: 'Brief in', variant: 'accent' },
  recommend: { label: 'Proactively recommend', variant: 'subtle' },
  radar: { label: 'Keep on the radar', variant: 'outline' },
}
export function ActionTag({ type }) {
  const { label, variant } = ACTIONS[type]
  return <Tag variant={variant}>{label}</Tag>
}

/* Build stage of a module — mvp | next | later */
export function StageTag({ stage }) {
  return <Tag variant="outline">Stage · {STAGES[stage].label}</Tag>
}
