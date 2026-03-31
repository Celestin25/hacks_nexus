'use client'

import { useEffect, useRef } from 'react'
import { shouldReveal } from '@/lib/reveal'

const metrics = [
  {
    value: '< 5 s',
    label: 'From inbound signal to first action',
    context: 'across email, forms, and webhook triggers',
  },
  {
    value: '6 hrs',
    label: 'Weekly admin time recovered per operator',
    context: 'no more retyping data between systems',
  },
  {
    value: '3×',
    label: 'More qualified leads reached same day',
    context: 'compared to manual routing workflows',
  },
  {
    value: '0',
    label: 'IT changes required to get started',
    context: 'NEXUS layers onto your existing stack',
  },
]

const quotes = [
  {
    text: 'We used to lose two hours every morning reconciling what came in overnight. That time is gone now.',
    role: 'Head of Revenue Ops, B2B SaaS',
  },
  {
    text: 'The first week it caught three inbound leads we would have missed entirely. That paid for itself.',
    role: 'Founder, Professional Services firm',
  },
]

export default function Impact() {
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
    <section
      ref={sectionRef}
      id="impact"
      className="section section-muted"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl mb-14 reveal">
          <p
            className="chip mb-3"
            style={{ color: 'rgba(148,163,184,1)' }}
          >
            Real outcomes
          </p>
          <h2
            className="text-3xl md:text-4xl mb-4 font-semibold leading-tight"
            style={{ color: '#f1f5f9' }}
          >
            Results that show up in{' '}
            <span style={{ color: 'var(--accent)' }}>the numbers that matter</span>
          </h2>
          <p
            className="text-lg font-body leading-relaxed"
            style={{ color: 'rgba(148,163,184,1)' }}
          >
            NEXUS is built for teams that measure everything. Every metric below is tracked by design —
            not surfaced after the fact.
          </p>
        </div>

        {/* Metrics grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px mb-16 rounded-sm overflow-hidden"
          style={{ background: 'rgba(255,255,255,0.06)' }}
        >
          {metrics.map((m, i) => (
            <div
              key={i}
              className={`reveal reveal-delay-${i + 1} p-8`}
              style={{ background: 'var(--bg-alt)' }}
            >
              <div
                className="text-4xl font-semibold mb-2 font-body"
                style={{ color: 'var(--accent)', letterSpacing: '-0.03em' }}
              >
                {m.value}
              </div>
              <div
                className="text-sm font-semibold mb-1 font-body"
                style={{ color: '#f1f5f9' }}
              >
                {m.label}
              </div>
              <div
                className="text-xs font-body"
                style={{ color: 'rgba(100,116,139,1)' }}
              >
                {m.context}
              </div>
            </div>
          ))}
        </div>

        {/* Quotes */}
        <div className="grid md:grid-cols-2 gap-6 mb-14">
          {quotes.map((q, i) => (
            <div
              key={i}
              className={`reveal reveal-delay-${i + 1} rounded-sm p-7`}
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
            >
              <p
                className="text-[1.05rem] leading-relaxed font-body italic mb-5"
                style={{ color: '#cbd5e1' }}
              >
                &ldquo;{q.text}&rdquo;
              </p>
              <p
                className="text-xs font-semibold uppercase tracking-wider font-body"
                style={{ color: 'rgba(100,116,139,1)' }}
              >
                {q.role}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center reveal">
          <p
            className="text-sm font-body mb-5"
            style={{ color: 'rgba(100,116,139,1)' }}
          >
            Early access is open. Join the teams already in queue.
          </p>
          <a href="#waitlist" className="btn-primary inline-flex items-center gap-2">
            Request early access
          </a>
        </div>
      </div>
    </section>
  )
}
