import { useEffect, useState } from 'react'

/* Current time, re-read every `interval` ms while `active`. */
export function useNow(active, interval = 250) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    if (!active) return
    const t = setInterval(() => setNow(Date.now()), interval)
    return () => clearInterval(t)
  }, [active, interval])
  return now
}
