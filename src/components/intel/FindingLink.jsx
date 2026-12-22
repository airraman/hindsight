import { Link, useParams } from 'react-router'
import { useWorkspace } from '../../hooks/useWorkspace'
import { paths } from '../../modules/registry'

/*
 * FindingLink — links to a finding wherever it lives. Same module: an
 * in-page anchor. Another module: that module's page, scrolled to the
 * finding (see HashScroll).
 */
export function FindingLink({ finding, children, className }) {
  const { moduleId } = useParams()
  const { client } = useWorkspace()
  const label = children ?? finding.headline
  if (finding.module === moduleId) {
    return (
      <a href={`#${finding.id}`} className={className}>
        {label}
      </a>
    )
  }
  return (
    <Link to={`${paths.module(client.id, finding.module)}#${finding.id}`} className={className}>
      {label}
    </Link>
  )
}
