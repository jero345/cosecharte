import { useEffect, useState } from 'react'

// Two-phase countdown:
//   phase 1: 3d 2h 2m 2s window from first visit (stored in localStorage)
//   phase 2: until 14 June 10:00 local of the current (or next) year
//   ended:   both phases over
const PHASE1_DURATION_MS = (3 * 24 * 3600 + 2 * 3600 + 2 * 60 + 2) * 1000
const STORAGE_KEY = 'cste_phase1_end'

function getPhase1End() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored && !Number.isNaN(Number(stored))) return Number(stored)
    const end = Date.now() + PHASE1_DURATION_MS
    localStorage.setItem(STORAGE_KEY, String(end))
    return end
  } catch {
    return Date.now() + PHASE1_DURATION_MS
  }
}

function getPhase2End() {
  const now = new Date()
  const year = now.getFullYear()
  let target = new Date(year, 5, 14, 10, 0, 0) // junio = mes 5 (0-indexed)
  if (target.getTime() <= Date.now()) target = new Date(year + 1, 5, 14, 10, 0, 0)
  return target.getTime()
}

function fmt(ms) {
  const d = Math.floor(ms / 86400000)
  const h = Math.floor((ms % 86400000) / 3600000)
  const m = Math.floor((ms % 3600000) / 60000)
  const s = Math.floor((ms % 60000) / 1000)
  const pad = (n) => (n < 10 ? `0${n}` : `${n}`)
  return { days: pad(d), hours: pad(h), minutes: pad(m), seconds: pad(s) }
}

export function useCountdown() {
  const [state, setState] = useState(() => {
    const p1 = getPhase1End()
    const now = Date.now()
    if (now < p1) return { phase: 1, ...fmt(p1 - now) }
    const p2 = getPhase2End()
    if (now < p2) return { phase: 2, ...fmt(p2 - now) }
    return { phase: 0, days: '00', hours: '00', minutes: '00', seconds: '00' }
  })

  useEffect(() => {
    const p1 = getPhase1End()
    const id = setInterval(() => {
      const now = Date.now()
      if (now < p1) {
        setState({ phase: 1, ...fmt(p1 - now) })
      } else {
        const p2 = getPhase2End()
        if (now < p2) setState({ phase: 2, ...fmt(p2 - now) })
        else {
          setState({ phase: 0, days: '00', hours: '00', minutes: '00', seconds: '00' })
          clearInterval(id)
        }
      }
    }, 1000)
    return () => clearInterval(id)
  }, [])

  return state
}
