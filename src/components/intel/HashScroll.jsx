import { useEffect } from 'react'
import { useLocation } from 'react-router'

/*
 * HashScroll — after a lazily loaded module renders, scroll to the
 * finding named in the URL hash, opening any collapsed section on the way.
 */
export function HashScroll() {
  const { hash } = useLocation()
  useEffect(() => {
    if (!hash) return
    const el = document.getElementById(decodeURIComponent(hash.slice(1)))
    if (!el) return
    for (let d = el.closest('details'); d; d = d.parentElement?.closest('details')) d.open = true
    el.scrollIntoView({ block: 'start' })
  }, [hash])
  return null
}
