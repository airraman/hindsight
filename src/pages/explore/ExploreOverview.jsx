import { Suspense } from 'react'
import { Check, CircleDashed, FlaskConical } from 'lucide-react'
import { DemoRepository } from '../../components/admin'
import { ExecutiveBrief } from '../../components/explore/ExecutiveBrief'
import { ModuleSlot } from '../../components/explore/ModuleSlot'
import { PageFooter } from '../../components/explore/PageFooter'
import { RadarSlot } from '../../components/explore/RadarSlot'
import { PageHeader, SectionHeader } from '../../components/ui'
import { formatDate } from '../../data/time'
import { useWorkspace } from '../../hooks/useWorkspace'
import { EXPLORE_GROUPS, modulesInGroup } from '../../modules/registry'
import styles from './ExploreOverview.module.css'

/*
 * Explore / Overview — the client intelligence dashboard frame.
 * Sections and module slots come from the registry. A built module
 * (registry `summary`) shows its overview card when the client has
 * compiled intelligence; otherwise the ModuleSlot placeholder.
 */
export default function ExploreOverview() {
  const { client, intelligence } = useWorkspace()

  return (
    <>
      <PageHeader
        eyebrow="Client overview"
        title={client.name}
        meta={`${client.sector} · ${client.market}`}
        aside={
          client.kind === 'demo' ? (
            <span className={styles.updated}>
              <FlaskConical size={14} aria-hidden="true" />
              Demonstration · created {formatDate(client.updatedAt)}
            </span>
          ) : client.updatedAt ? (
            <span className={styles.updated}>
              <Check size={14} strokeWidth={2.5} className={styles.check} aria-hidden="true" />
              Updated {formatDate(client.updatedAt)}
            </span>
          ) : (
            <span className={styles.updated}>
              <CircleDashed size={14} aria-hidden="true" />
              Intelligence not compiled
            </span>
          )
        }
      />

      <ExecutiveBrief client={client} brief={intelligence?.executiveBrief} />

      {client.kind === 'demo' && <DemoRepository />}

      {EXPLORE_GROUPS.map((group) => {
        const modules = modulesInGroup(group.id)
        const radar = modules.find((m) => m.id === 'signal-radar')
        const rest = modules.filter((m) => m !== radar)
        const featured = group.id === 'strategic-opportunities'

        return (
          <section
            key={group.id}
            className={`${styles.section} ${featured ? styles.featured : ''}`}
            aria-labelledby={`section-${group.id}`}
          >
            <SectionHeader
              id={`section-${group.id}`}
              number={group.number}
              title={group.title}
              description={group.description}
            />
            {radar &&
              (intelligence && radar.summary ? (
                <Suspense fallback={<RadarSlot module={radar} />}>
                  <radar.summary module={radar} />
                </Suspense>
              ) : (
                <RadarSlot module={radar} />
              ))}
            <div className={styles.grid}>
              {rest.map((m) => {
                const Summary = intelligence && m.summary
                return Summary ? (
                  <Suspense key={m.id} fallback={<ModuleSlot module={m} />}>
                    <Summary module={m} />
                  </Suspense>
                ) : (
                  <ModuleSlot key={m.id} module={m} />
                )
              })}
            </div>
          </section>
        )
      })}

      <PageFooter client={client} />
    </>
  )
}
