import { ArrowLeft, ArrowRight, FastForward } from 'lucide-react'
import { useNavigate, useParams } from 'react-router'
import { CompletionSummary, ResearchStages, SimulationNotice } from '../../components/admin'
import { Button, Card, CardHeader, PageHeader, TextLink } from '../../components/ui'
import { competitorsFor, configFor, summaryFor } from '../../data/admin/selectors'
import { geographyLabel, historyLabel, jobProgress } from '../../data/admin/simulation'
import { formatDate } from '../../data/time'
import { useAdminStore } from '../../hooks/useAdminStore'
import { useNow } from '../../hooks/useNow'
import { useWorkspace } from '../../hooks/useWorkspace'
import { paths } from '../../modules/registry'
import styles from './ResearchJob.module.css'

/*
 * Research job — live progress of a simulated run, then its completion
 * summary. Progress is computed from the job's start time, so the
 * admin can leave and return; the store finishes the job on time
 * wherever they are.
 */
export default function ResearchJob() {
  const { jobId } = useParams()
  const navigate = useNavigate()
  const { client: current } = useWorkspace()
  const { state, completeJob } = useAdminStore()
  const job = state.researchJobs.find((j) => j.id === jobId)
  const running = job?.status === 'running'
  const now = useNow(running)

  if (!job || !job.simulated) {
    return (
      <>
        <PageHeader eyebrow="Admin · Research" title="Research job not found" />
        <p>
          This job does not exist in the current session. <TextLink to={paths.admin(current.id)}>Return to the admin dashboard</TextLink>
        </p>
      </>
    )
  }

  const record = state.clients.find((c) => c.id === job.clientId)
  const config = configFor(state, record.id)
  const competitors = competitorsFor(state, record.id)
  const progress = jobProgress(job, { clientName: record.name, competitorCount: competitors.length, historyYears: config.historyYears }, now)
  const summary = summaryFor(state, job.id)
  const scope = `${historyLabel(config.historyYears)} · ${geographyLabel(config.geography)} · ${config.categoryIds.length} categories · ${competitors.length} competitors`

  if (!running && summary) {
    return (
      <>
        <PageHeader
          eyebrow="Admin · Research complete"
          title={`${record.name} is ready`}
          meta={`Simulated research completed ${formatDate(job.completedAt.slice(0, 10))} · ${scope}`}
          aside={
            <Button icon={ArrowRight} onClick={() => navigate(paths.explore(record.id))}>
              Open Client Dashboard
            </Button>
          }
        />
        <SimulationNotice title="Illustrative results">
          These results describe what a real research run would report. They are computed from the configuration; no sources were
          accessed and the new workspace contains no findings.
        </SimulationNotice>
        <CompletionSummary summary={summary} />
        <footer className={styles.footer}>
          <Button variant="secondary" icon={ArrowLeft} onClick={() => navigate(paths.admin(current.id))}>
            Admin dashboard
          </Button>
          <Button icon={ArrowRight} onClick={() => navigate(paths.explore(record.id))}>
            Open Client Dashboard
          </Button>
        </footer>
      </>
    )
  }

  const remaining = Math.ceil(progress.remainingMs / 1000)

  return (
    <>
      <PageHeader
        eyebrow="Admin · Deep research"
        title={`Researching ${record.name}`}
        meta={scope}
        aside={<span className={styles.eta}>{progress.done ? 'Finishing…' : `About ${remaining}s remaining`}</span>}
      />
      <SimulationNotice>
        A timed simulation of the research pipeline. No websites are visited, no sources are read and no findings are generated.
        You can leave this page; the run continues and appears on the admin dashboard.
      </SimulationNotice>

      <Card>
        <CardHeader title={progress.done ? 'Preparing repository' : progress.stages[progress.activeIndex]?.label} />
        <ResearchStages progress={progress} />
      </Card>

      <footer className={styles.footer}>
        <Button variant="secondary" icon={ArrowLeft} onClick={() => navigate(paths.admin(current.id))}>
          Admin dashboard
        </Button>
        <Button variant="ghost" icon={FastForward} onClick={() => completeJob(job.id)}>
          Skip to completion
        </Button>
      </footer>
    </>
  )
}
