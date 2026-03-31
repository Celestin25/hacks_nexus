'use client'

import { useEffect } from 'react'
import { shouldReveal } from '@/lib/reveal'

function syncRevealClasses() {
  document.querySelectorAll('.reveal').forEach((el) => {
    const r = el.getBoundingClientRect()
    /* Visible or scrolled past — not still entirely below the fold */
    if (r.top <= window.innerHeight) {
      el.classList.add('revealed')
    }
  })
}

export default function ScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (shouldReveal(entry)) {
            entry.target.classList.add('revealed')
          }
        })
      },
      { threshold: 0, rootMargin: '0px 0px -10px 0px' }
    )

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    syncRevealClasses()
    requestAnimationFrame(syncRevealClasses)

    return () => observer.disconnect()
  }, [])

  return null
}
