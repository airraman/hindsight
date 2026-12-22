import { useEffect, useState } from 'react'
import { Loader2, Plus, RefreshCw, Sparkles } from 'lucide-react'
import { CompetitorCard, CompetitorForm } from '../../../components/admin'
import { Button } from '../../../components/ui'
import { discoverCompetitors, discoveryKey, localId } from '../../../data/admin/draft'
import { industryLabel } from '../../../data/admin/simulation'
import styles from './Steps.module.css'

const DISCOVERY_MS = 1500

/*
 * Competitive landscape. Discovery is simulated: suggestions come from
 * a static list for the selected industry after a short delay. The
 * administrator approves, edits, removes or adds competitors manually.
 */
export function StepCompetitors({ draft, errors, onChange }) {
  const { profile, competitors, discovery } = draft
  const key = discoveryKey(profile)
  const stale = discovery.status === 'done' && discovery.key !== key
  const [adding, setAdding] = useState(false)

  // Functional updates, so quick successive actions never overwrite each other.
  const updateCompetitors = (fn) => onChange((d) => ({ competitors: fn(d.competitors) }))

  // Run discovery on first arrival; the result lands after a short simulated delay.
  useEffect(() => {
    if (discovery.status === 'idle') onChange({ discovery: { status: 'running', key } })
  }, [discovery.status, key, onChange])

  useEffect(() => {
    if (discovery.status !== 'running') return
    const t = setTimeout(() => {
      onChange((d) => ({
        discovery: { status: 'done', key },
        // Keep manual additions and approved items; replace unreviewed suggestions.
        competitors: [...d.competitors.filter((c) => c.origin === 'manual' || c.approved), ...discoverCompetitors(d.profile).filter((s) => !d.competitors.some((c) => c.name.toLowerCase() === s.name.toLowerCase()))],
      }))
    }, DISCOVERY_MS)
    return () => clearTimeout(t)
  }, [discovery.status, key, onChange])

  const approved = competitors.filter((c) => c.approved).length
  const proposed = competitors.length - approved
  const running = discovery.status === 'running'

  return (
    <div className={styles.step}>
      <header className={styles.head}>
        <h2 className={styles.title}>Competitive landscape</h2>
        <p className={styles.lede}>
          Approve the competitors research should track. Only approved competitors are included.
        </p>
      </header>

      {running ? (
        <div className={styles.discovering} role="status">
          <Loader2 size={18} className={styles.spin} aria-hidden="true" />
          <div>
            <p className={styles.discoverTitle}>Discovering competitors for {profile.name || 'this company'}…</p>
            <p className={styles.discoverText}>Simulated discovery: suggestions come from a prototype list, not a live search.</p>
          </div>
        </div>
      ) : (
        <div className={styles.toolbar}>
          <p className={styles.counts}>
            <Sparkles size={14} aria-hidden="true" />
            {approved} approved · {proposed} proposed
            {profile.industryId ? ` · suggestions for ${industryLabel(profile.industryId)}` : ' · no industry selected'}
          </p>
          <div className={styles.toolbarActions}>
            {proposed > 0 && (
              <Button variant="secondary" onClick={() => updateCompetitors((list) => list.map((c) => ({ ...c, approved: true })))}>
                Approve all
              </Button>
            )}
            <Button variant="ghost" icon={RefreshCw} onClick={() => onChange({ discovery: { status: 'running', key } })}>
              {stale ? 'Profile changed · run again' : 'Run discovery again'}
            </Button>
          </div>
        </div>
      )}

      {!running && competitors.length === 0 && (
        <p className={styles.empty}>
          {profile.industryId && profile.industryId !== 'other'
            ? 'No suggestions remain. Add competitors manually below.'
            : 'No suggestions are available without a listed industry. Add competitors manually below.'}
        </p>
      )}

      {competitors.length > 0 && (
        <ul className={styles.cards}>
          {competitors.map((c) => (
            <CompetitorCard
              key={c.id}
              competitor={c}
              onChange={(next) => updateCompetitors((list) => list.map((x) => (x.id === c.id ? next : x)))}
              onRemove={() => updateCompetitors((list) => list.filter((x) => x.id !== c.id))}
            />
          ))}
        </ul>
      )}

      {adding ? (
        <div className={styles.addPanel}>
          <h3 className={styles.subTitle}>Add a competitor</h3>
          <CompetitorForm
            initial={{ id: localId(), name: '', website: '', description: '', classification: 'direct', origin: 'manual', approved: true }}
            submitLabel="Add competitor"
            onCancel={() => setAdding(false)}
            onSubmit={(c) => {
              updateCompetitors((list) => [...list, c])
              setAdding(false)
            }}
          />
        </div>
      ) : (
        <div>
          <Button variant="secondary" icon={Plus} onClick={() => setAdding(true)} disabled={running}>
            Add competitor manually
          </Button>
        </div>
      )}

      {errors.set && (
        <p className={styles.error} role="alert">
          {errors.set}
        </p>
      )}
    </div>
  )
}
