import { ArrowRight, Plus } from 'lucide-react'
import { Link, useNavigate } from 'react-router'
import { CoverageMeter } from '../../components/admin'
import { Button, Callout, Card, CardHeader, PageHeader, Stat, StatGroup, Tag, TextLink } from '../../components/ui'
import { competitorsFor, configFor, coverageFor, latestJobFor, runningJobs } from '../../data/admin/selectors'
import { industryLabel, jobProgress } from '../../data/admin/simulation'
import { formatDate } from '../../data/time'
import { useAdminStore } from '../../hooks/useAdminStore'
import { useNow } from '../../hooks/useNow'
import { useWorkspace } from '../../hooks/useWorkspace'
import { paths } from '../../modules/registry'
import styles from './AdminDashboard.module.css'

function RepositoryStatus({ record, progress }) {
  if (record.status === 'researching') return <Tag variant="accent">Researching · {progress?.percent ?? 0}%</Tag>
  if (record.kind === 'live') return <Tag variant="solid">Ready · live intelligence</Tag>
  return <Tag variant="outline">Ready · demonstration</Tag>
}

/*
 * Admin dashboard — every client in the session, its repository
 * status and research coverage, plus active research. Frontend-only:
 * figures come from the admin store.
 */
export default function AdminDashboard() {
  const navigate = useNavigate()
  const { client: current } = useWorkspace()
  const { state } = useAdminStore()
  const active = runningJobs(state)
  const now = useNow(active.length > 0, 500)

  const rows = state.clients.map((record) => {
    const job = latestJobFor(state, record.id)
    const config = configFor(state, record.id)
    const progress =
      job?.status === 'running'
        ? jobProgress(job, { clientName: record.name, competitorCount: competitorsFor(state, record.id).length, historyYears: config?.historyYears }, now)
        : null
    return { record, job, progress, coverage: coverageFor(state, record.id) }
  })
  const ready = state.clients.filter((c) => c.status === 'ready').length
  const draft = state.draft

  return (
    <>
      <PageHeader
        eyebrow="Admin"
        title="Client onboarding"
        meta="Onboard clients, configure their research and track repository status."
        aside={
          <Button icon={Plus} onClick={() => navigate(paths.onboarding(current.id))}>
            Add New Client
          </Button>
        }
      />

      <StatGroup>
        <Stat value={state.clients.length} label="Clients onboarded" />
        <Stat value={ready} label="Research repositories ready" />
        <Stat value={active.length} label="Active research processes" />
      </StatGroup>

      {draft && draft.profile.name.trim() && (
        <Callout label="Draft in progress" className={styles.draft}>
          <p>
            Onboarding for <strong>{draft.profile.name}</strong> was left at step {draft.step + 1} of 4.{' '}
            <TextLink to={paths.onboarding(current.id)}>Resume onboarding</TextLink>
          </p>
        </Callout>
      )}

      {active.length > 0 && (
        <Card className={styles.section}>
          <CardHeader title="Active research" />
          <ul className={styles.active}>
            {rows
              .filter((r) => r.progress)
              .map(({ record, job, progress }) => (
                <li key={job.id}>
                  <div className={styles.activeHead}>
                    <span className={styles.activeName}>{record.name}</span>
                    <span className={styles.activeMsg}>
                      {progress.stages[progress.activeIndex]?.label ?? 'Finishing'} · {progress.percent}%
                    </span>
                    <Link className={styles.activeLink} to={paths.research(current.id, job.id)}>
                      View progress <ArrowRight size={13} aria-hidden="true" />
                    </Link>
                  </div>
                  <span className={styles.bar} aria-hidden="true">
                    <span style={{ width: `${progress.percent}%` }} />
                  </span>
                </li>
              ))}
          </ul>
        </Card>
      )}

      <Card className={styles.section} padded={false}>
        <div className={styles.tableHead}>
          <CardHeader title={`Clients · ${state.clients.length}`} ruled={false} />
        </div>
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">Client</th>
              <th scope="col">Industry</th>
              <th scope="col">Repository status</th>
              <th scope="col">Last research</th>
              <th scope="col">Coverage</th>
              <th scope="col">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ record, job, progress, coverage }) => (
              <tr key={record.id}>
                <th scope="row" data-label="Client">
                  <span className={styles.name}>{record.name}</span>
                  <span className={styles.site}>{record.website}</span>
                </th>
                <td data-label="Industry">{industryLabel(record.industryId)}</td>
                <td data-label="Repository status">
                  <RepositoryStatus record={record} progress={progress} />
                </td>
                <td data-label="Last research">
                  {job?.completedAt ? formatDate(job.completedAt.slice(0, 10)) : 'In progress'}
                  {job?.simulated && <span className={styles.sim}>Simulated</span>}
                </td>
                <td data-label="Coverage">
                  <CoverageMeter coverage={coverage} />
                </td>
                <td className={styles.actionCell}>
                  {record.status === 'ready' ? (
                    <TextLink to={paths.explore(record.id)}>Open</TextLink>
                  ) : (
                    <TextLink to={paths.research(current.id, job.id)}>Progress</TextLink>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <p className={styles.note}>
        Prototype admin. Clients onboarded here exist for this browser session only, and their research is simulated.
      </p>
    </>
  )
}
