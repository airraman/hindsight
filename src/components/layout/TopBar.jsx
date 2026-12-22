import { CalendarDays, ChevronDown, Menu } from 'lucide-react'
import { Link, useLocation } from 'react-router'
import { useWorkspace } from '../../hooks/useWorkspace'
import { getModule, MODES, paths } from '../../modules/registry'
import { Dropdown } from '../ui'
import { AgencyMark } from './Brand'
import styles from './TopBar.module.css'

/* Derive "Explore / Client / Module" from the current path. */
function useBreadcrumb(client) {
  const { pathname } = useLocation()
  const [, , , modeSeg, moduleSeg] = pathname.split('/') // '', 'clients', id, mode, module
  if (modeSeg === 'admin') {
    const page = { onboarding: 'Add new client', research: 'Research' }[moduleSeg]
    return page ? [{ label: 'Admin', to: paths.admin(client.id) }, { label: page }] : [{ label: 'Admin' }, { label: 'Dashboard' }]
  }
  const mode = MODES[modeSeg]
  const module = getModule(moduleSeg)
  const crumbs = []
  if (mode) crumbs.push({ label: mode.label, to: mode.id === 'explore' ? paths.explore(client.id) : null })
  else if (modeSeg === 'design-system') crumbs.push({ label: 'System' })
  crumbs.push({ label: client.name, to: module ? paths.explore(client.id) : null })
  if (module) crumbs.push({ label: module.title })
  else if (modeSeg === 'design-system') crumbs.push({ label: 'Design system' })
  return crumbs
}

export function TopBar({ onMenu }) {
  const { client, period, periods, setPeriodId } = useWorkspace()
  const crumbs = useBreadcrumb(client)

  return (
    <header className={styles.topbar}>
      <div className={styles.left}>
        <button type="button" className={styles.menu} onClick={onMenu} aria-label="Open navigation">
          <Menu size={20} />
        </button>
        <AgencyMark />
        <span className={styles.rule} aria-hidden="true" />
        <nav aria-label="Breadcrumb">
          <ol className={styles.crumbs}>
            {crumbs.map((c, i) => {
              const last = i === crumbs.length - 1
              return (
                <li key={i} className={last ? styles.current : undefined} aria-current={last ? 'page' : undefined}>
                  {c.to && !last ? <Link to={c.to}>{c.label}</Link> : c.label}
                </li>
              )
            })}
          </ol>
        </nav>
      </div>

      <Dropdown
        label="Reporting period"
        align="end"
        options={periods}
        selectedId={period.id}
        onSelect={setPeriodId}
        renderTrigger={({ open, triggerProps }) => (
          <button type="button" className={styles.period} {...triggerProps}>
            <CalendarDays size={15} aria-hidden="true" />
            <span className="sr-only">Reporting period: </span>
            <span>{period.label}</span>
            <ChevronDown size={14} className={open ? styles.flip : undefined} aria-hidden="true" />
          </button>
        )}
      />
    </header>
  )
}
