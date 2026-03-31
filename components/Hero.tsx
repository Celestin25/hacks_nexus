'use client'

import { useEffect, useRef } from 'react'
import { ArrowRight } from 'lucide-react'

const stats = [
  { value: '< 5 s', label: 'Typical first response' },
  { value: '100%', label: 'Inbound events captured' },
  { value: '0', label: 'Copy-paste handoffs' },
  { value: 'One', label: 'Layer across your stack' },
]

const pillars = [
  {
    title: 'Hear every signal',
    body: 'Inboxes, forms, webhooks, and tools — monitored continuously.',
  },
  {
    title: 'Decide with context',
    body: 'Agents read CRM history and policy before anything is sent.',
  },
  {
    title: 'Act across systems',
    body: 'CRM, chat, email, and calendar update together, every time.',
  },
]

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.classList.add('revealed')
  }, [])

  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center overflow-hidden pt-24 pb-20 border-b border-[var(--border-light)]">
      {/* Animated gradient glow background */}
      <div className="absolute inset-0 hero-glow" />
      {/* Grid overlay */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
      {/* Bottom fade to bg */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, var(--bg))' }}
      />

      <div
        ref={ref}
        className="reveal relative z-10 max-w-6xl mx-auto px-6 w-full"
      >
        <p className="text-[var(--accent)] text-sm font-semibold tracking-widest uppercase font-body mb-5">
          Agentic Automation Architecture
        </p>

        <h1 className="text-4xl sm:text-5xl md:text-[3.5rem] leading-[1.08] mb-8 max-w-4xl font-bold tracking-tight">
          Your tools don&apos;t talk to each other.
          <br />
          <span className="headline-accent">We connect them.</span>
        </h1>

        <ul className="space-y-2 mb-4 text-lg text-[var(--muted)] max-w-xl font-body">
          <li>Faster responses when leads arrive.</li>
          <li>Fewer dropped opportunities.</li>
          <li>One operational picture across apps.</li>
        </ul>

        <p className="text-[var(--muted-2)] text-sm mb-10 max-w-xl font-body">
          Built by engineers. Built for revenue and operations teams that need reliability, not another
          dashboard.
        </p>

        <div className="flex flex-col sm:flex-row items-start gap-3 mb-20">
          <a href="#waitlist" className="btn-primary inline-flex items-center gap-2">
            Request early access
            <ArrowRight size={18} strokeWidth={2} />
          </a>
          <a href="#how-it-works" className="btn-outline inline-flex items-center gap-2">
            How it works
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-10 md:gap-8 mb-16 pt-10 border-t border-[var(--border-light)]">
          {pillars.map((p) => (
            <div key={p.title}>
              <h2 className="text-base font-semibold text-[var(--text)] mb-2 font-body">{p.title}</h2>
              <p className="text-sm text-[var(--muted)] leading-relaxed font-body">{p.body}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 pt-8 border-t border-[var(--border-light)]">
          {stats.map((s, i) => (
            <div key={i} className="reveal" style={{ transitionDelay: `${i * 0.06}s` }}>
              <div className="stat-value mb-1">{s.value}</div>
              <div className="text-sm text-[var(--muted)] font-body leading-snug">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
