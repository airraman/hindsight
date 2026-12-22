import { Suspense } from 'react'
import { Navigate, useParams } from 'react-router'
import { PageFooter } from '../../components/explore/PageFooter'
import { ModuleSpec } from '../../components/explore/ModuleSpec'
import { HashScroll } from '../../components/intel'
import { PageHeader } from '../../components/ui'
import { useWorkspace } from '../../hooks/useWorkspace'
import { getGroup, getModule, paths } from '../../modules/registry'

/*
 * Explore module route. Renders the module's own component once it
 * exists (registry `component`); until then, its specification.
 */
export default function ModulePage() {
  const { moduleId } = useParams()
  const { client } = useWorkspace()
  const module = getModule(moduleId)

  if (!module || module.mode !== 'explore') return <Navigate to={paths.explore(client.id)} replace />

  const group = getGroup(module.group)
  const Component = module.component

  return (
    <>
      <PageHeader
        eyebrow={[`${group.number} ${group.title}`, `Component ${module.number}`]}
        title={module.title}
        meta={`${client.name} · ${client.sector}`}
      />
      {Component ? (
        <Suspense fallback={<p className="sr-only">Loading {module.title}…</p>}>
          <Component key={client.id} module={module} />
          <HashScroll />
        </Suspense>
      ) : (
        <ModuleSpec module={module} />
      )}
      <PageFooter client={client} />
    </>
  )
}
