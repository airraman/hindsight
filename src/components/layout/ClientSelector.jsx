import { Activity, ChevronDown } from 'lucide-react'
import { Dropdown } from '../ui'
import { useWorkspace } from '../../hooks/useWorkspace'
import styles from './ClientSelector.module.css'

export function ClientSelector() {
  const { client, clients, switchClient } = useWorkspace()

  return (
    <Dropdown
      label="Switch client workspace"
      theme="dark"
      align="stretch"
      options={clients.map((c) => ({ id: c.id, label: c.name, description: `${c.sector} · ${c.market}` }))}
      selectedId={client.id}
      onSelect={switchClient}
      renderTrigger={({ open, triggerProps }) => (
        <button type="button" className={styles.trigger} {...triggerProps}>
          <span className={styles.icon} aria-hidden="true">
            <Activity size={16} strokeWidth={2.25} />
          </span>
          <span className={styles.text}>
            <span className={styles.caption}>Client workspace</span>
            <span className={styles.name}>{client.name}</span>
          </span>
          <ChevronDown size={16} className={`${styles.chevron} ${open ? styles.open : ''}`} aria-hidden="true" />
        </button>
      )}
    />
  )
}
