import { ChevronsUpDown } from 'lucide-react'
import { useNavigate } from 'react-router'
import { currentUser } from '../../data/user'
import { useWorkspace } from '../../hooks/useWorkspace'
import { paths } from '../../modules/registry'
import { Dropdown } from '../ui'
import styles from './UserProfile.module.css'

/* Profile area — placeholder identity until authentication exists. */
export function UserProfile({ onNavigate }) {
  const navigate = useNavigate()
  const { client } = useWorkspace()

  const options = [
    { id: 'admin', label: 'Admin Dashboard', description: 'Clients and research status' },
    { id: 'onboarding', label: 'Add New Client', description: 'Onboard and configure research' },
    { id: 'design-system', label: 'Design system', description: 'Tokens and components' },
    { id: 'sign-out', label: 'Sign out', description: 'Available once authentication is added' },
  ]
  const routes = { admin: paths.admin, onboarding: paths.onboarding, 'design-system': paths.designSystem }

  return (
    <Dropdown
      label={currentUser.name}
      theme="dark"
      align="stretch"
      placement="above"
      options={options}
      onSelect={(id) => {
        const to = routes[id]
        if (to) {
          navigate(to(client.id))
          onNavigate?.()
        }
      }}
      renderTrigger={({ triggerProps }) => (
        <button type="button" className={styles.trigger} {...triggerProps} aria-label="Account menu">
          <span className={styles.avatar} aria-hidden="true">
            {currentUser.initials}
          </span>
          <span className={styles.text}>
            <span className={styles.name}>{currentUser.name}</span>
            <span className={styles.role}>{currentUser.role}</span>
          </span>
          <ChevronsUpDown size={14} className={styles.chevron} aria-hidden="true" />
        </button>
      )}
    />
  )
}
