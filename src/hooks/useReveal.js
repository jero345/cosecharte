import { useEffect, useRef } from 'react'

// Adds the `.visible` class to the element when it enters the viewport.
// Mirrors the original IntersectionObserver pattern used in the static page.
export function useReveal({ threshold = 0.15, stagger = 0 } = {}) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          if (stagger > 0) setTimeout(() => e.target.classList.add('visible'), stagger)
          else e.target.classList.add('visible')
          io.unobserve(e.target)
        })
      },
      { threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold, stagger])
  return ref
}

// Reveal a whole list of children with cascading delay (used by the timeline).
export function useStaggerReveal(selector, step = 120) {
  const ref = useRef(null)
  useEffect(() => {
    const root = ref.current
    if (!root) return
    const items = root.querySelectorAll(selector)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const idx = Array.from(items).indexOf(entry.target)
          setTimeout(() => entry.target.classList.add('visible'), Math.max(idx, 0) * step)
          io.unobserve(entry.target)
        })
      },
      { threshold: 0.1 },
    )
    items.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [selector, step])
  return ref
}
