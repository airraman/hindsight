import { Check } from 'lucide-react'
import styles from './WizardProgress.module.css'

/*
 * Step indicator. Steps before the furthest one reached can be
 * revisited; steps ahead can only be reached with "Continue", which
 * validates the current step first.
 */
export function WizardProgress({ steps, current, reached, onSelect }) {
  return (
    <nav aria-label="Onboarding steps">
      <ol className={styles.steps}>
        {steps.map((step, i) => {
          const state = i < current ? 'complete' : i === current ? 'current' : 'upcoming'
          const canVisit = i <= reached && i !== current
          return (
            <li key={step.id} className={`${styles.step} ${styles[state]}`}>
              <button
                type="button"
                className={styles.button}
                disabled={!canVisit}
                onClick={() => onSelect(i)}
                aria-current={i === current ? 'step' : undefined}
              >
                <span className={styles.marker} aria-hidden="true">
                  {state === 'complete' ? <Check size={13} strokeWidth={3} /> : i + 1}
                </span>
                <span className={styles.text}>
                  <span className={styles.number}>Step {i + 1}</span>
                  <span className={styles.label}>{step.label}</span>
                </span>
                <span className="sr-only">{state === 'complete' ? ' (complete)' : state === 'current' ? ' (current)' : ''}</span>
              </button>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
