'use client'

import { useEffect, useRef, useState } from 'react'

/** True once the element has been on screen. Fires once, then stops watching. */
export function useSeen<T extends Element>(threshold = 0.5) {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setSeen(true)
        observer.disconnect()
      },
      { threshold }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return [ref, seen] as const
}

/** Read when something is about to move, never during render. */
export function prefersCalm() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
