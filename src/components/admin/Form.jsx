import { useId } from 'react'
import styles from './Form.module.css'

/*
 * Form primitives for admin flows. Errors are announced with the
 * field (aria-describedby) and shown in text, never by color alone.
 */
export function Field({ label, optional, hint, error, children, className = '' }) {
  const id = useId()
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined
  return (
    <div className={`${styles.field} ${className}`}>
      <label className={styles.label} htmlFor={id}>
        {label}
        {optional ? <span className={styles.optional}>Optional</span> : <span className={styles.required}>Required</span>}
      </label>
      {children({ id, 'aria-describedby': describedBy, 'aria-invalid': error ? true : undefined })}
      {hint && !error && (
        <p className={styles.hint} id={`${id}-hint`}>
          {hint}
        </p>
      )}
      {error && (
        <p className={styles.error} id={`${id}-error`} role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

export function TextInput({ value, onChange, ...rest }) {
  return <input className={styles.input} value={value} onChange={(e) => onChange(e.target.value)} {...rest} />
}

export function TextArea({ value, onChange, rows = 3, ...rest }) {
  return <textarea className={styles.textarea} rows={rows} value={value} onChange={(e) => onChange(e.target.value)} {...rest} />
}

export function Select({ value, onChange, options, placeholder, ...rest }) {
  return (
    <select className={styles.select} value={value} onChange={(e) => onChange(e.target.value)} {...rest}>
      {placeholder && <option value="">{placeholder}</option>}
      {options.map((o) => (
        <option key={o.id} value={o.id}>
          {o.label}
        </option>
      ))}
    </select>
  )
}

/* Large selectable card for radio / checkbox choices. */
export function ChoiceCard({ type = 'radio', name, checked, onChange, label, description }) {
  return (
    <label className={`${styles.choice} ${checked ? styles.choiceOn : ''}`}>
      <input type={type} name={name} checked={checked} onChange={onChange} className={styles.choiceInput} />
      <span className={styles.choiceText}>
        <span className={styles.choiceLabel}>{label}</span>
        {description && <span className={styles.choiceDesc}>{description}</span>}
      </span>
    </label>
  )
}
