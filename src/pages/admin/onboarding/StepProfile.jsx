import { Field, Select, TextArea, TextInput } from '../../../components/admin'
import { INDUSTRIES } from '../../../data/admin/options'
import styles from './Steps.module.css'

export function StepProfile({ profile, errors, onChange }) {
  const set = (key) => (value) => onChange({ ...profile, [key]: value })
  return (
    <div className={styles.step}>
      <header className={styles.head}>
        <h2 className={styles.title}>Company profile</h2>
        <p className={styles.lede}>Who the client is. Name and website identify the company for research.</p>
      </header>
      <div className={styles.grid2}>
        <Field label="Company name" error={errors.name}>
          {(p) => <TextInput {...p} value={profile.name} onChange={set('name')} autoComplete="organization" placeholder="e.g. Acme Outdoor" />}
        </Field>
        <Field label="Official website" error={errors.website} hint="The company’s own domain, not a retailer or social page.">
          {(p) => <TextInput {...p} value={profile.website} onChange={set('website')} inputMode="url" autoComplete="url" placeholder="example.com" />}
        </Field>
        <Field label="Headquarters" optional>
          {(p) => <TextInput {...p} value={profile.headquarters} onChange={set('headquarters')} placeholder="City, country" />}
        </Field>
        <Field label="Industry" optional hint="Used to propose competitors in the next step.">
          {(p) => <Select {...p} value={profile.industryId} onChange={set('industryId')} options={INDUSTRIES} placeholder="Select an industry" />}
        </Field>
      </div>
      <Field label="Business description" optional>
        {(p) => (
          <TextArea
            {...p}
            rows={4}
            value={profile.description}
            onChange={set('description')}
            placeholder="What the company does, its main brands and markets."
          />
        )}
      </Field>
    </div>
  )
}
