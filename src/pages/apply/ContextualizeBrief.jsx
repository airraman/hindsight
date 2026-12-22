import { FileText, Sparkles, Upload } from 'lucide-react'
import { useId, useState } from 'react'
import { PageFooter } from '../../components/explore/PageFooter'
import { Button, Callout, Card, CardHeader, Eyebrow, PageHeader, StageTag } from '../../components/ui'
import { useWorkspace } from '../../hooks/useWorkspace'
import { getModule } from '../../modules/registry'
import styles from './ContextualizeBrief.module.css'

/*
 * Apply / Contextualize My Brief — input surface and output outline.
 * Analysis is intentionally not wired: no AI integration at this stage.
 */
export default function ContextualizeBrief() {
  const { client } = useWorkspace()
  const module = getModule('contextualize-brief')
  const [brief, setBrief] = useState('')
  const [context, setContext] = useState('')
  const [fileName, setFileName] = useState(null)
  const briefId = useId()
  const contextId = useId()
  const fileId = useId()

  const onFile = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setFileName(file.name)
    file.text().then(setBrief)
  }

  const words = brief.trim() ? brief.trim().split(/\s+/).length : 0

  return (
    <>
      <PageHeader eyebrow={['Apply', `Component ${module.number}`]} title={module.title} meta={`${client.name} · ${client.sector}`} />

      <p className={styles.lead}>{module.question}</p>

      <div className={styles.layout}>
        <Card as="form" className={styles.input} onSubmit={(e) => e.preventDefault()}>
          <CardHeader title="Your brief" icon={FileText} />

          <div className={styles.field}>
            <div className={styles.labelRow}>
              <label htmlFor={briefId} className={styles.label}>
                Paste the strategic or creative brief
              </label>
              <span className={styles.count}>{words} words</span>
            </div>
            <textarea
              id={briefId}
              className={styles.textarea}
              rows={12}
              value={brief}
              onChange={(e) => setBrief(e.target.value)}
              placeholder="Background, objective, audience, the ask, mandatories…"
            />
          </div>

          <div className={styles.upload}>
            <label htmlFor={fileId} className={styles.uploadLabel}>
              <Upload size={16} aria-hidden="true" />
              <span>
                <strong>Or load a text file</strong>
                <span className={styles.uploadHint}>{fileName ? `Loaded: ${fileName}` : '.txt or .md — PDF and Word support comes later'}</span>
              </span>
            </label>
            <input id={fileId} type="file" accept=".txt,.md,text/plain,text/markdown" className="sr-only" onChange={onFile} />
          </div>

          <div className={styles.field}>
            <label htmlFor={contextId} className={styles.label}>
              Additional context or questions <span className={styles.optional}>Optional</span>
            </label>
            <textarea
              id={contextId}
              className={styles.textarea}
              rows={3}
              value={context}
              onChange={(e) => setContext(e.target.value)}
              placeholder="e.g. Is the audience definition still right given recent category shifts?"
            />
          </div>

          <div className={styles.actions}>
            <Button type="submit" icon={Sparkles} disabled>
              Contextualize brief
            </Button>
            <span className={styles.actionNote}>Analysis is not connected in this build stage.</span>
          </div>
        </Card>

        <div className={styles.side}>
          <Card>
            <CardHeader title="What Hindsight will return" />
            <ol className={styles.outputs}>
              {module.outputs.map(([name, spec], i) => (
                <li key={name}>
                  <span className={styles.outputNum}>{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <p className={styles.outputName}>{name}</p>
                    <p className={styles.outputSpec}>{spec}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className={styles.stage}>
              <StageTag stage={module.stage} />
            </div>
          </Card>

          <Callout label="Guardrail" tone="accent">
            {module.keyBehavior}
          </Callout>

          <Card padded className={styles.drawsOn}>
            <Eyebrow tone="muted">Draws on</Eyebrow>
            <p>Business Pulse, Competitive, Cultural &amp; Consumer, Macro, Signal Radar and SWOT for {client.name}.</p>
          </Card>
        </div>
      </div>

      <PageFooter client={client} />
    </>
  )
}
