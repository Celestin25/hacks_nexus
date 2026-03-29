'use client'

import { useEffect, useRef } from 'react'
import { ArrowRight, Zap, Link2, Brain } from 'lucide-react'

const stats = [
  { value: '< 5s', label: 'Lead response time' },
  { value: '100%', label: 'Opportunities captured' },
  { value: '0', label: 'Manual steps required' },
  { value: '10x', label: 'ROI vs legacy tools' },
]

const flowSteps = [
  { icon: '📧', label: 'Email arrives' },
  { icon: '⚡', label: 'NEXUS activates' },
  { icon: '📋', label: 'CRM updated' },
  { icon: '💬', label: 'WhatsApp sent' },
  { icon: '🤖', label: 'AI follows up' },
]

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.classList.add('revealed')
  }, [])

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden mesh-gradient grid-bg pt-16">
      {/* Ambient glows */}
      <div className="absolute top-1/3 left-1/4 w-[560px] h-[560px] rounded-full bg-[#2EB9C2]/6 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[440px] h-[440px] rounded-full bg-[#A050CA]/6 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[#4278EC]/3 blur-[160px] pointer-events-none" />

      <div
        ref={ref}
        className="reveal relative z-10 max-w-5xl mx-auto px-6 text-center pt-10 pb-8"
      >
        {/* Chip */}
        <div className="chip mb-8 mx-auto w-fit">
          <span className="w-1.5 h-1.5 rounded-full bg-[#2EB9C2] animate-pulse inline-block" />
          Agentic Automation Architecture · Early Access
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold leading-[1.08] tracking-tight mb-6">
          Your AI Agents Are{' '}
          <span className="gradient-text">Siloed.</span>
          <br />
          We Connect Them.
        </h1>

        {/* Sub-headline */}
        <p className="text-[#8888AA] text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          HACS NEXUS is the intelligent middle layer that turns your disconnected tools —
          Gmail, WhatsApp, CRM, ChatGPT — into one unified, profit-generating machine.
          A lead arrives; NEXUS handles everything. <strong className="text-[#E8E8F0]">In seconds.</strong>
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a href="#waitlist" className="btn-primary flex items-center gap-2">
            Get Early Access
            <ArrowRight size={18} />
          </a>
          <a href="#how-it-works" className="btn-outline flex items-center gap-2">
            See How It Works
          </a>
        </div>

        {/* Live flow diagram */}
        <div className="mb-16 overflow-x-auto">
          <div className="flex items-center justify-center gap-0 min-w-max mx-auto px-4">
            {flowSteps.map((step, i) => (
              <div key={i} className="flex items-center">
                <div
                  className="card rounded-2xl px-4 py-3 flex flex-col items-center gap-1 min-w-[92px]"
                  style={{ animationDelay: `${i * 0.15}s` }}
                >
                  <span className="text-2xl">{step.icon}</span>
                  <span className="text-xs text-[#8888AA] whitespace-nowrap">{step.label}</span>
                </div>
                {i < flowSteps.length - 1 && (
                  <div className="relative w-12 h-0.5 mx-1 overflow-hidden flex-shrink-0">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#2EB9C2]/40 to-transparent" />
                    <div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-[#2EB9C2] to-transparent animate-flow"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
          <p className="text-xs text-[#6B6B8A] mt-3 text-center">↑ What NEXUS does automatically, every time a lead arrives</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <div
              key={i}
              className="card rounded-2xl p-6 text-center reveal"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="stat-value gradient-text mb-1">{s.value}</div>
              <div className="text-sm text-[#6B6B8A]">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-[#6B6B8A] text-xs animate-bounce">
        <span>Scroll to explore</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>
    </section>
  )
}
