import { Radar } from 'lucide-react'
import {
  ActionTag,
  ActivityStatus,
  Button,
  Callout,
  Card,
  CardHeader,
  CardSection,
  ConfidenceTag,
  Eyebrow,
  PageHeader,
  SectionHeader,
  SourceLine,
  StageTag,
  Stat,
  StatGroup,
  Tag,
  TextLink,
  TrendIndicator,
} from '../components/ui'
import styles from './DesignSystem.module.css'

const COLORS = [
  ['Energetic Red', '--red-500', '#FF230A'],
  ['Almost Black', '--neutral-900', '#171515'],
  ['Dark Gray', '--neutral-800', '#313131'],
  ['Medium Gray', '--neutral-600', '#474747'],
  ['Light Gray', '--neutral-500', '#717171'],
  ['Border', '--neutral-200', '#DEDCDC'],
  ['Not-Quite White', '--neutral-100', '#EFEEEE'],
  ['Surface', '--neutral-000', '#FFFFFF'],
  ['Navigation', '--navy-900', '#131C2F'],
  ['Product mark', '--blue-500', '#3B6AE8'],
]

/* Living reference for tokens and patterns. Sample content is fictional. */
export default function DesignSystem() {
  return (
    <>
      <PageHeader eyebrow="System" title="Design system" meta="Tokens and reusable patterns for Hindsight modules." />

      <section className={styles.section}>
        <SectionHeader number="01" title="Color" description="Restrained neutrals; red marks emphasis and the new" />
        <div className={styles.swatches}>
          {COLORS.map(([name, token, hex]) => (
            <div key={token} className={styles.swatch}>
              <span className={styles.chip} style={{ background: `var(${token})` }} />
              <p className={styles.swatchName}>{name}</p>
              <p className={styles.swatchMeta}>
                {hex} · <code>{token}</code>
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <SectionHeader number="02" title="Typography" description="Franklin for structure, condensed for labels, Garamond for voice" />
        <Card>
          <div className={styles.typeRow}>
            <span className={styles.typeMeta}>Page title · Sans 800 · 40</span>
            <p className={styles.tPage}>Alder Running</p>
          </div>
          <div className={styles.typeRow}>
            <span className={styles.typeMeta}>Section · Condensed · 28</span>
            <p className={styles.tSection}>Client Intelligence</p>
          </div>
          <div className={styles.typeRow}>
            <span className={styles.typeMeta}>Brief headline · Serif italic · 30</span>
            <p className={styles.tSerif}>Everyday running is becoming the battleground.</p>
          </div>
          <div className={styles.typeRow}>
            <span className={styles.typeMeta}>Card title · Sans 700 · 18</span>
            <p className={styles.tCard}>Competitive Intelligence</p>
          </div>
          <div className={styles.typeRow}>
            <span className={styles.typeMeta}>Item headline · Sans 600 · 16</span>
            <p className={styles.tItem}>Daily trainers are carrying growth</p>
          </div>
          <div className={styles.typeRow}>
            <span className={styles.typeMeta}>Body · Sans 400 · 14</span>
            <p className={styles.tBody}>Daily trainers grew 13% YoY. Full-year revenue guidance remains +6–8%.</p>
          </div>
          <div className={styles.typeRow}>
            <span className={styles.typeMeta}>Eyebrow · Condensed · 12</span>
            <Eyebrow>{['Performance + guidance', 'Dec 10']}</Eyebrow>
          </div>
        </Card>
      </section>

      <section className={styles.section}>
        <SectionHeader number="03" title="Status" description="Text always carries meaning; color only reinforces it" />
        <div className={styles.grid2}>
          <Card>
            <CardHeader title="Competitor activity" />
            <ul className={styles.rows}>
              <li><span>Strideform</span><ActivityStatus status="new" /></li>
              <li><span>Milemark</span><ActivityStatus status="none" /></li>
              <li><span>Northline</span><ActivityStatus status="insufficient" /></li>
            </ul>
          </Card>
          <Card>
            <CardHeader title="Tags & indicators" />
            <div className={styles.stack}>
              <div className={styles.inline}>
                <ConfidenceTag level="high" />
                <ConfidenceTag level="medium" />
                <ConfidenceTag level="low" />
              </div>
              <div className={styles.inline}>
                <ActionTag type="brief-in" />
                <ActionTag type="recommend" />
                <ActionTag type="radar" />
              </div>
              <div className={styles.inline}>
                <TrendIndicator trend="improving" />
                <TrendIndicator trend="stable" />
                <TrendIndicator trend="deteriorating" />
              </div>
              <div className={styles.inline}>
                <StageTag stage="mvp" />
                <Tag variant="solid">Solid</Tag>
                <Tag variant="outline">Outline</Tag>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <section className={styles.section}>
        <SectionHeader number="04" title="Data display" description="Evidence-linked findings: what, so what, source" />
        <div className={styles.grid2}>
          <Card>
            <CardHeader title="Business Pulse" action={<TextLink to=".">Business detail</TextLink>} />
            <StatGroup>
              <Stat value="$286M" label="Q3 net revenue" />
              <Stat value="+8%" label="Revenue YoY" />
              <Stat value="46.2%" label="Gross margin" />
            </StatGroup>
            <CardSection className={styles.finding}>
              <Eyebrow>Performance + guidance</Eyebrow>
              <h4 className={styles.tItem}>Daily trainers are carrying growth</h4>
              <p className={styles.tBody}>That makes everyday comfort the clearest growth story to take into Q1.</p>
              <SourceLine items={['Alder Q3 results & earnings call', 'Dec 10', 'High confidence']} />
            </CardSection>
            <CardSection className={styles.finding}>
              <Callout label="Ask the client">What can Alder offer first-time runners beyond the shoe itself?</Callout>
            </CardSection>
          </Card>
          <Card tone="dark">
            <CardHeader title="Signal & Inflection Point Radar" icon={Radar} ruled={false} action={<Eyebrow tone="inverse">Top 3 signals</Eyebrow>} />
            <div className={styles.darkItem}>
              <div className={styles.inlineBetween}>
                <Eyebrow tone="accent">01</Eyebrow>
                <ConfidenceTag level="high" onDark />
              </div>
              <h4 className={styles.tItem}>Beginners are the new battleground</h4>
              <p className={styles.tBodyInverse}>Trainer growth and a rival’s launch point to a market beyond serious runners.</p>
              <SourceLine tone="inverse" items={['Alder Q3 results, Dec 10', 'Strideform, Dec 12']} />
            </div>
          </Card>
        </div>
      </section>

      <section className={styles.section}>
        <SectionHeader number="05" title="Controls" />
        <Card>
          <div className={styles.inline}>
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button disabled>Disabled</Button>
            <TextLink to=".">Text link</TextLink>
          </div>
        </Card>
      </section>
    </>
  )
}
