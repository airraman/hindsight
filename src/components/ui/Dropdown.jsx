import { Check } from 'lucide-react'
import { useCallback, useId, useRef, useState } from 'react'
import { useDismiss } from '../../hooks/useDismiss'
import styles from './Dropdown.module.css'

/*
 * Dropdown — accessible single-select popover used by the client
 * selector, reporting period and profile menu.
 *
 * renderTrigger({ open, triggerProps }) must spread triggerProps
 * onto a <button>. `options`: [{ id, label, description }].
 */
export function Dropdown({
  renderTrigger,
  options,
  selectedId,
  onSelect,
  label,
  align = 'start',
  placement = 'below',
  theme = 'light',
  footer,
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const menuId = useId()
  const close = useCallback(() => setOpen(false), [])
  useDismiss(ref, open, close)

  const triggerProps = {
    'aria-haspopup': 'listbox',
    'aria-expanded': open,
    'aria-controls': menuId,
    onClick: () => setOpen((o) => !o),
  }

  return (
    <div className={styles.root} ref={ref}>
      {renderTrigger({ open, triggerProps })}
      {open && (
        <div className={`${styles.menu} ${styles[align]} ${styles[placement]} ${styles[theme]}`}>
          {label && <p className={styles.menuLabel}>{label}</p>}
          <ul id={menuId} role="listbox" aria-label={label}>
            {options.map((opt) => {
              const selected = opt.id === selectedId
              return (
                <li key={opt.id}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={selected}
                    className={`${styles.option} ${selected ? styles.selected : ''}`}
                    onClick={() => {
                      onSelect?.(opt.id)
                      close()
                    }}
                  >
                    <span className={styles.optionText}>
                      <span className={styles.optionLabel}>{opt.label}</span>
                      {opt.description && <span className={styles.optionDesc}>{opt.description}</span>}
                    </span>
                    {selected && <Check size={14} strokeWidth={2.5} className={styles.check} aria-hidden="true" />}
                  </button>
                </li>
              )
            })}
          </ul>
          {footer && <div className={styles.footer}>{typeof footer === 'function' ? footer(close) : footer}</div>}
        </div>
      )}
    </div>
  )
}
