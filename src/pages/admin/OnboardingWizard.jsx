import { useCallback, useState } from 'react'
import { ArrowLeft, ArrowRight, Microscope } from 'lucide-react'
import { useNavigate } from 'react-router'
import { SimulationNotice, WizardProgress } from '../../components/admin'
import { Button, Card, PageHeader } from '../../components/ui'
import { emptyDraft, WIZARD_STEPS } from '../../data/admin/draft'
import { validateCompetitorSet, validateConfig, validateProfile } from '../../data/admin/simulation'
import { useAdminStore } from '../../hooks/useAdminStore'
import { useWorkspace } from '../../hooks/useWorkspace'
import { paths } from '../../modules/registry'
import { StepCompetitors } from './onboarding/StepCompetitors'
import { StepProfile } from './onboarding/StepProfile'
import { StepResearch } from './onboarding/StepResearch'
import { StepReview } from './onboarding/StepReview'
import styles from './OnboardingWizard.module.css'

const VALIDATORS = [
  (d) => validateProfile(d.profile),
  (d) => validateCompetitorSet(d.competitors),
  (d) => validateConfig(d.config),
  () => ({}),
]

/*
 * Add New Client — a four-step wizard over the onboarding draft. The
 * draft lives in the admin store (persisted for the session), so data
 * survives moving between steps, leaving the page and reloading.
 * Errors show only after "Continue" is attempted on a step.
 */
export default function OnboardingWizard() {
  const navigate = useNavigate()
  const { client } = useWorkspace()
  const { state, updateDraft, clearDraft, startResearch } = useAdminStore()
  const draft = state.draft ?? emptyDraft()
  const [attempted, setAttempted] = useState({})

  const patch = useCallback(
    (p) => updateDraft((d) => ({ ...d, ...(typeof p === 'function' ? p(d) : p) })),
    [updateDraft],
  )

  const step = draft.step
  const errors = attempted[step] ? VALIDATORS[step](draft) : {}

  const goTo = (i) => {
    patch({ step: i })
    window.scrollTo?.(0, 0)
    document.getElementById('main')?.scrollTo?.(0, 0)
  }

  const next = () => {
    const errs = VALIDATORS[step](draft)
    if (Object.keys(errs).length) {
      setAttempted((a) => ({ ...a, [step]: true }))
      return
    }
    const to = step + 1
    patch({ step: to, reached: Math.max(draft.reached, to) })
    window.scrollTo?.(0, 0)
  }

  const initiate = () => {
    // Re-validate every step in case an earlier one was edited into an invalid state.
    const bad = VALIDATORS.findIndex((v) => Object.keys(v(draft)).length)
    if (bad !== -1) {
      setAttempted((a) => ({ ...a, [bad]: true }))
      goTo(bad)
      return
    }
    const { jobId } = startResearch(draft)
    navigate(paths.research(client.id, jobId))
  }

  const discard = () => {
    clearDraft()
    setAttempted({})
    navigate(paths.admin(client.id))
  }

  return (
    <>
      <PageHeader
        eyebrow="Admin · Add new client"
        title={draft.profile.name.trim() || 'New client'}
        meta="Set up the company, its competitors and the research scope."
        aside={
          <Button variant="ghost" onClick={discard}>
            Discard draft
          </Button>
        }
      />

      <WizardProgress steps={WIZARD_STEPS} current={step} reached={draft.reached} onSelect={goTo} />

      <Card className={styles.card}>
        {step === 0 && <StepProfile profile={draft.profile} errors={errors} onChange={(profile) => patch({ profile })} />}
        {step === 1 && <StepCompetitors draft={draft} errors={errors} onChange={patch} />}
        {step === 2 && <StepResearch config={draft.config} errors={errors} onChange={(config) => patch({ config })} />}
        {step === 3 && <StepReview draft={draft} onEdit={goTo} />}

        {step === 3 && (
          <SimulationNotice title="Research will be simulated">
            Initiating creates the client and runs a timed simulation of the nine research stages (about 20 seconds). No websites
            are visited and no findings are produced.
          </SimulationNotice>
        )}

        <footer className={styles.footer}>
          {step > 0 ? (
            <Button variant="secondary" icon={ArrowLeft} onClick={() => goTo(step - 1)}>
              Back
            </Button>
          ) : (
            <Button variant="secondary" icon={ArrowLeft} onClick={() => navigate(paths.admin(client.id))}>
              Admin dashboard
            </Button>
          )}
          {step < 3 ? (
            <Button onClick={next}>
              Continue <ArrowRight size={16} aria-hidden="true" />
            </Button>
          ) : (
            <Button icon={Microscope} onClick={initiate}>
              Initiate Deep Research
            </Button>
          )}
        </footer>
      </Card>
    </>
  )
}
