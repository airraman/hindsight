import { X } from 'lucide-react'
import { NavLink } from 'react-router'
import { useWorkspace } from '../../hooks/useWorkspace'
import { APPLY_MODULES, EXPLORE_GROUPS, modulesInGroup, OVERVIEW, paths } from '../../modules/registry'
import { ProductMark } from './Brand'
import { ClientSelector } from './ClientSelector'
import { UserProfile } from './UserProfile'
import styles from './Sidebar.module.css'

function NavItem({ to, icon: Icon, children, end, onNavigate }) {
  return (
    <li>
      <NavLink
        to={to}
        end={end}
        onClick={onNavigate}
        className={({ isActive }) => `${styles.item} ${isActive ? styles.active : ''}`}
      >
        <Icon size={16} strokeWidth={1.9} className={styles.itemIcon} aria-hidden="true" />
        <span>{children}</span>
      </NavLink>
    </li>
  )
}

/*
 * Primary navigation. Explore groups and Apply items are generated
 * from the module registry, so adding a module needs no change here.
 */
export function Sidebar({ open, onClose }) {
  const { client } = useWorkspace()

  return (
    <aside className={`${styles.sidebar} ${open ? styles.open : ''}`} aria-label="Primary">
      <div className={styles.brandRow}>
        <ProductMark />
        <button type="button" className={styles.close} onClick={onClose} aria-label="Close navigation">
          <X size={18} />
        </button>
      </div>

      <div className={styles.selector}>
        <ClientSelector />
      </div>

      <nav className={styles.nav}>
        <p className={styles.modeLabel}>Explore</p>
        <ul className={styles.list}>
          <NavItem to={paths.explore(client.id)} icon={OVERVIEW.icon} end onNavigate={onClose}>
            {OVERVIEW.title}
          </NavItem>
        </ul>

        {EXPLORE_GROUPS.map((group) => (
          <div key={group.id} className={styles.group}>
            <p className={styles.groupLabel}>{group.title}</p>
            <ul className={styles.list}>
              {modulesInGroup(group.id).map((m) => (
                <NavItem key={m.id} to={paths.module(client.id, m.id)} icon={m.icon} onNavigate={onClose}>
                  {m.title}
                </NavItem>
              ))}
            </ul>
          </div>
        ))}

        <hr className={styles.divider} />

        <p className={styles.modeLabel}>Apply</p>
        <ul className={styles.list}>
          {APPLY_MODULES.map((m) => (
            <NavItem key={m.id} to={paths.module(client.id, m.id)} icon={m.icon} onNavigate={onClose}>
              {m.title}
            </NavItem>
          ))}
        </ul>

        {client.notice && (
          <div className={styles.notice}>
            <p className={styles.noticeTitle}>{client.notice.title}</p>
            <p className={styles.noticeText}>{client.notice.text}</p>
          </div>
        )}
      </nav>

      <div className={styles.profile}>
        <UserProfile onNavigate={onClose} />
      </div>
    </aside>
  )
}
