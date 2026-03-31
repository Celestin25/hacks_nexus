'use client'

import { useEffect, useRef } from 'react'
import { Clock, AlertTriangle, DollarSign } from 'lucide-react'
import { shouldReveal } from '@/lib/reveal'

const pains = [
  {
    icon: Clock,
    title: 'Leads go cold while someone finds the CRM password',
    stat: '78%',
    statLabel: 'of B2B buyers expect a response within an hour',
    desc: 'A strong inbound signal is only valuable if your team acts before the prospect moves on. Manual routing is too slow at volume.',
  },
  {
    icon: AlertTriangle,
    title: 'Every app is a separate island',
    stat: '6+ hrs',
    statLabel: 'typical weekly time lost to retyping data between tools',
    desc: "Email, chat, spreadsheets, and CRM rarely share one timeline. People fill the gaps by hand — which doesn't scale.",
  },
  {
    icon: DollarSign,
    title: 'Simple automation breaks on real decisions',
    stat: 'Rules',
    statLabel: 'only get you so far when a lead needs judgment',
    desc: 'Moving rows between systems is not the same as reading context, choosing tone, and escalating when it matters.',
  },
]

export default function Problem() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (shouldReveal(e)) {
            e.target.querySelectorAll('.reveal').forEach((el) => el.classList.add('revealed'))
          }
        })
      },
      { threshold: 0, rootMargin: '0px 0px -10px 0px' }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="section section-muted relative" id="problem">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl mb-14 reveal">
          <p className="chip mb-3">The problem</p>
          <h2 className="text-3xl md:text-4xl mb-4 font-semibold leading-tight">
            Most teams are leaving revenue on the table — not because they lack tools, but because nothing
            connects them cleanly.
          </h2>
          <p className="text-[var(--muted)] text-lg font-body leading-relaxed">
            The cost shows up as slow follow-up, stale CRM records, and staff time spent on work that should
            happen automatically.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {pains.map((pain, i) => {
            const Icon = pain.icon
            return (
              <div key={i} className={`card rounded-sm p-7 reveal reveal-delay-${i + 1}`}>
                <div className="w-10 h-10 rounded-sm flex items-center justify-center mb-5 border border-[var(--border-light)] bg-[var(--bg)] text-[var(--muted-2)]">
                  <Icon size={22} strokeWidth={1.75} />
                </div>

                <div className="text-2xl font-semibold mb-1 text-[var(--text)] font-body">{pain.stat}</div>
                <div className="text-xs text-[var(--muted-2)] mb-4 uppercase tracking-wide font-body">
                  {pain.statLabel}
                </div>

                <h3 className="text-lg font-semibold text-[var(--text)] mb-3 font-body">{pain.title}</h3>
                <p className="text-[var(--muted)] text-sm leading-relaxed font-body">{pain.desc}</p>
              </div>
            )
          })}
        </div>

        <p className="text-center text-[var(--muted-2)] text-sm mt-12 reveal font-body max-w-2xl mx-auto">
          The fix is usually not &quot;one more app&quot; — it is an intelligent layer that sits between the
          tools you already pay for.
        </p>
      </div>
    </section>
  )
}
