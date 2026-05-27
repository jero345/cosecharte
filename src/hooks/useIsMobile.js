import { useEffect, useState } from 'react'

// Single source of truth for "is this a touch / mobile device".
// Combines viewport width + UA sniff because iOS Safari sometimes lies.
export function useIsMobile() {
  const [mobile, setMobile] = useState(() => isMobile())
  useEffect(() => {
    const onResize = () => setMobile(isMobile())
    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return mobile
}

export function isMobile() {
  if (typeof window === 'undefined') return false
  return (
    window.matchMedia('(max-width: 768px)').matches ||
    /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)
  )
}

export function isTouchDevice() {
  if (typeof window === 'undefined') return false
  return (
    (('ontouchstart' in window || navigator.maxTouchPoints > 0) &&
      !window.matchMedia('(pointer: fine)').matches) ||
    /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
  )
}
