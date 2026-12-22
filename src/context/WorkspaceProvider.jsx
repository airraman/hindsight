import { useCallback, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { competitorsFor, configFor, latestJobFor, repositoryFor, summaryFor } from '../data/admin/selectors'
import { getWorkspace } from '../data/repository'
import { useAdminStore } from '../hooks/useAdminStore'
import { DEFAULT_PERIOD_ID, reportingPeriods } from '../data/time'
import { WorkspaceContext } from './workspaceContext'

/*
 * Holds workspace-level state shared by the shell and every module:
 * the active client (owned by the URL), its intelligence workspace
 * (null when none has been compiled) and the reporting period.
 *
 * Onboarded demo clients have no intelligence, so every module keeps
 * its absence state. Their `repository` carries the demonstration
 * repository descriptor (scope, competitors, illustrative summary).
 */
export function WorkspaceProvider({ client, children }) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [periodId, setPeriodId] = useState(DEFAULT_PERIOD_ID)

  const period = reportingPeriods.find((p) => p.id === periodId) ?? reportingPeriods[0]
  const { state, clients } = useAdminStore()
  const intelligence = getWorkspace(client.id)

  const repository = useMemo(() => {
    const record = repositoryFor(state, client.id)
    if (!record) return null
    const job = latestJobFor(state, client.id)
    return {
      ...record,
      config: configFor(state, client.id),
      competitors: competitorsFor(state, client.id),
      summary: job ? summaryFor(state, job.id) : null,
    }
  }, [state, client.id])

  // Keep the strategist on the same view when switching clients.
  const switchClient = useCallback(
    (nextId) => {
      if (nextId === client.id) return
      navigate(pathname.replace(`/clients/${client.id}`, `/clients/${nextId}`))
    },
    [client.id, navigate, pathname],
  )

  const value = useMemo(
    () => ({ client, clients, intelligence, repository, period, periods: reportingPeriods, setPeriodId, switchClient }),
    [client, clients, intelligence, repository, period, switchClient],
  )

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>
}
