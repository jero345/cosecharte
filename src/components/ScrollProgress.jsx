import { useEffect, useRef } from 'react'

// 2px progress bar pinned to the top edge, scaleX driven by scroll percentage.
export default function ScrollProgress() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    function update() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop
      const docH = document.documentElement.scrollHeight - window.innerHeight
      const pct = docH > 0 ? scrollTop / docH : 0
      el.style.transform = `scaleX(${pct})`
    }
    window.addEventListener('scroll', update, { passive: true })
    update()
    return () => window.removeEventListener('scroll', update)
  }, [])
  return <div id="scroll-progress" ref={ref} />
}
