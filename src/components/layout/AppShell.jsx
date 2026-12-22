import { useState } from 'react'
import { Navigate, Outlet, useParams } from 'react-router'
import { DEFAULT_CLIENT_ID } from '../../data/clients'
import { useAdminStore } from '../../hooks/useAdminStore'
import { WorkspaceProvider } from '../../context/WorkspaceProvider'
import { Sidebar } from './Sidebar'
import { TopBar } from './TopBar'
import styles from './AppShell.module.css'

/*
 * AppShell — persistent frame for every client view: sidebar, top
 * bar and a scrollable content column. The client comes from the URL
 * and must be one whose repository is ready (built-in or onboarded).
 */
export function AppShell() {
  const { clientId } = useParams()
  const { clients } = useAdminStore()
  const client = clients.find((c) => c.id === clientId)
  const [navOpen, setNavOpen] = useState(false)

  if (!client) return <Navigate to={`/clients/${DEFAULT_CLIENT_ID}/explore`} replace />

  return (
    <WorkspaceProvider client={client}>
      <div className={styles.shell}>
        <Sidebar open={navOpen} onClose={() => setNavOpen(false)} />
        {navOpen && <div className={styles.overlay} onClick={() => setNavOpen(false)} aria-hidden="true" />}
        <div className={styles.main}>
          <TopBar onMenu={() => setNavOpen(true)} />
          <main className={styles.content} id="main">
            <Outlet />
          </main>
        </div>
      </div>
    </WorkspaceProvider>
  )
}
