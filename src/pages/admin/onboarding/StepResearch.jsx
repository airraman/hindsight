import { ChoiceCard, Field, TextInput } from '../../../components/admin'
import { Button } from '../../../components/ui'
import { GEOGRAPHIES, HISTORICAL_OPTIONS, RESEARCH_CATEGORIES } from '../../../data/admin/options'
import styles from './Steps.module.css'

export function StepResearch({ config, errors, onChange }) {
  const set = (patch) => onChange({ ...config, ...patch })
  const toggle = (id) =>
    set({
      categoryIds: config.categoryIds.includes(id)
        ? config.categoryIds.filter((c) => c !== id)
        : RESEARCH_CATEGORIES.map((c) => c.id).filter((c) => c === id || config.categoryIds.includes(c)),
    })
  const all = config.categoryIds.length === RESEARCH_CATEGORIES.length

  return (
    <div className={styles.step}>
      <header className={styles.head}>
        <h2 className={styles.title}>Research configuration</h2>
        <p className={styles.lede}>How far back to look, what to research, and where.</p>
      </header>

      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>Historical coverage</legend>
        <div className={styles.choices3}>
          {HISTORICAL_OPTIONS.map((h) => (
            <ChoiceCard
              key={h.years}
              name="history"
              checked={config.historyYears === h.years}
              onChange={() => set({ historyYears: h.years })}
              label={h.label}
              description={h.description}
            />
          ))}
        </div>
      </fieldset>

      <fieldset className={styles.fieldset}>
        <div className={styles.legendRow}>
          <legend className={styles.legend}>
            Research categories <span className={styles.legendMeta}>{config.categoryIds.length} of {RESEARCH_CATEGORIES.length} selected</span>
          </legend>
          <Button variant="ghost" onClick={() => set({ categoryIds: all ? [] : RESEARCH_CATEGORIES.map((c) => c.id) })}>
            {all ? 'Clear all' : 'Select all'}
          </Button>
        </div>
        <div className={styles.choices2}>
          {RESEARCH_CATEGORIES.map((c) => (
            <ChoiceCard
              key={c.id}
              type="checkbox"
              checked={config.categoryIds.includes(c.id)}
              onChange={() => toggle(c.id)}
              label={c.label}
              description={c.description}
            />
          ))}
        </div>
        {errors.categories && (
          <p className={styles.error} role="alert">
            {errors.categories}
          </p>
        )}
      </fieldset>

      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>Geographic focus</legend>
        <div className={styles.choices5}>
          {GEOGRAPHIES.map((g) => (
            <ChoiceCard
              key={g.id}
              name="geography"
              checked={config.geography.id === g.id}
              onChange={() => set({ geography: { ...config.geography, id: g.id } })}
              label={g.label}
            />
          ))}
        </div>
        {config.geography.id === 'custom' && (
          <Field label="Custom geography" error={errors.geography} className={styles.customGeo}>
            {(p) => (
              <TextInput
                {...p}
                value={config.geography.custom}
                onChange={(v) => set({ geography: { id: 'custom', custom: v } })}
                placeholder="e.g. UK and Ireland, Latin America"
              />
            )}
          </Field>
        )}
      </fieldset>
    </div>
  )
}
