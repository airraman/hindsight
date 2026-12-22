import { useState } from 'react'
import { Check, Pencil, Trash2 } from 'lucide-react'
import { COMPETITOR_TYPES } from '../../data/admin/options'
import { competitorTypeLabel, validateCompetitor } from '../../data/admin/simulation'
import { Button, Tag } from '../ui'
import { Field, Select, TextArea, TextInput } from './Form'
import styles from './CompetitorCard.module.css'

const TYPE_OPTIONS = Object.entries(COMPETITOR_TYPES).map(([id, t]) => ({ id, label: t.label }))

/* Inline editor, shared by "edit" and "add manually". */
export function CompetitorForm({ initial, submitLabel, onSubmit, onCancel }) {
  const [draft, setDraft] = useState(initial)
  const [errors, setErrors] = useState({})
  const set = (key) => (value) => setDraft((d) => ({ ...d, [key]: value }))

  const submit = (e) => {
    e.preventDefault()
    const next = validateCompetitor(draft)
    setErrors(next)
    if (!Object.keys(next).length) onSubmit(draft)
  }

  return (
    <form className={styles.form} onSubmit={submit} noValidate>
      <div className={styles.formGrid}>
        <Field label="Name" error={errors.name}>
          {(p) => <TextInput {...p} value={draft.name} onChange={set('name')} autoComplete="off" />}
        </Field>
        <Field label="Website" optional error={errors.website}>
          {(p) => <TextInput {...p} value={draft.website} onChange={set('website')} placeholder="example.com" autoComplete="off" />}
        </Field>
        <Field label="Classification">
          {(p) => <Select {...p} value={draft.classification} onChange={set('classification')} options={TYPE_OPTIONS} />}
        </Field>
      </div>
      <Field label="Description" optional>
        {(p) => <TextArea {...p} rows={2} value={draft.description} onChange={set('description')} />}
      </Field>
      <div className={styles.formActions}>
        <Button type="submit">{submitLabel}</Button>
        <Button variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  )
}

/*
 * A proposed or approved competitor. Suggestions stay "Proposed"
 * until the administrator approves them; only approved competitors
 * are carried into research.
 */
export function CompetitorCard({ competitor, onChange, onRemove }) {
  const [editing, setEditing] = useState(false)
  const c = competitor

  if (editing) {
    return (
      <li className={`${styles.card} ${styles.editing}`}>
        <CompetitorForm
          initial={c}
          submitLabel="Save changes"
          onCancel={() => setEditing(false)}
          onSubmit={(next) => {
            onChange(next)
            setEditing(false)
          }}
        />
      </li>
    )
  }

  return (
    <li className={`${styles.card} ${c.approved ? styles.approved : ''}`}>
      <div className={styles.main}>
        <div className={styles.titleRow}>
          <h4 className={styles.name}>{c.name}</h4>
          <Tag variant={c.classification === 'direct' ? 'solid' : 'outline'}>{competitorTypeLabel(c.classification)}</Tag>
          <span className={c.approved ? styles.statusOn : styles.status}>{c.approved ? 'Approved' : 'Proposed'}</span>
        </div>
        <p className={styles.website}>{c.website || 'Website not provided'}</p>
        {c.description && <p className={styles.desc}>{c.description}</p>}
        <p className={styles.origin}>{c.origin === 'manual' ? 'Added manually' : 'Simulated suggestion · verify before approving'}</p>
      </div>
      <div className={styles.actions}>
        {!c.approved && (
          <Button variant="secondary" icon={Check} onClick={() => onChange({ ...c, approved: true })}>
            Approve
          </Button>
        )}
        <Button variant="ghost" icon={Pencil} onClick={() => setEditing(true)} aria-label={`Edit ${c.name}`}>
          Edit
        </Button>
        <Button variant="ghost" icon={Trash2} onClick={onRemove} aria-label={`Remove ${c.name}`}>
          Remove
        </Button>
      </div>
    </li>
  )
}
