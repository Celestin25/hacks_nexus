'use client'

import { useEffect, useRef } from 'react'
import { Check, X, Minus } from 'lucide-react'
import { shouldReveal } from '@/lib/reveal'

const features = [
  'AI-powered decisions (not just triggers)',
  'Multi-agent collaboration',
  'Works with tools you already use',
  'Real-time execution (< 5 seconds)',
  'No IT overhaul required',
  'Learns and improves over time',
  'Human + AI team integration',
  'Complex conditional logic',
]

type Status = 'yes' | 'no' | 'partial'

const competitors: { name: string; tag: string; color: string; scores: Status[] }[] = [
  {
    name: 'Dumb pipes',
    tag: 'Zapier, Make',
    color: 'var(--muted)',
    scores: ['no', 'no', 'yes', 'partial', 'yes', 'no', 'no', 'partial'],
  },
  {
    name: 'Walled gardens',
    tag: 'Large suites',
    color: 'var(--muted)',
    scores: ['partial', 'no', 'no', 'yes', 'no', 'partial', 'partial', 'yes'],
  },
  {
    name: 'HACS NEXUS',
    tag: 'Intelligent layer',
    color: 'var(--accent)',
    scores: ['yes', 'yes', 'yes', 'yes', 'yes', 'yes', 'yes', 'yes'],
  },
]

function StatusIcon({ status }: { status: Status }) {
  if (status === 'yes') return <Check size={16} className="text-[var(--accent)]" strokeWidth={2} />
  if (status === 'partial') return <Minus size={16} className="text-amber-700" strokeWidth={2} />
  return <X size={16} className="text-[var(--muted-2)]" strokeWidth={2} />
}

export default function WhyNexus() {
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
    <section ref={sectionRef} id="why-nexus" className="section section-muted">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl mb-14 reveal">
          <p className="chip mb-3">Why NEXUS</p>
          <h2 className="text-3xl md:text-4xl mb-4 font-semibold leading-tight">
            In the <span className="headline-accent">intelligent middle</span> of your stack
          </h2>
          <p className="text-[var(--muted)] text-lg font-body leading-relaxed">
            Point-to-point automation and monolithic suites solve different problems. NEXUS targets the
            space between: flexible integrations, with room for real judgment.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="card rounded-sm p-6 reveal reveal-delay-1">
            <h3 className="font-semibold text-[var(--text)] mb-2 font-body">Integration tools</h3>
            <p className="text-sm text-[var(--muted)] leading-relaxed font-body mb-3">
              <span className="text-[var(--muted-2)]">Examples: Zapier, Make.</span> Excellent for linear
              &quot;if this then that&quot; flows. They do not replace a staffed desk when a lead needs a
              nuanced decision.
            </p>
          </div>

          <div className="card rounded-sm p-6 reveal reveal-delay-2">
            <h3 className="font-semibold text-[var(--text)] mb-2 font-body">Single-vendor suites</h3>
            <p className="text-sm text-[var(--muted)] leading-relaxed font-body mb-3">
              <span className="text-[var(--muted-2)]">Examples: enterprise CRM platforms.</span> Powerful
              when you go all-in. Less helpful when your workflow spans best-of-breed products and chat apps
              your team already uses.
            </p>
          </div>
        </div>

        <div className="card rounded-sm overflow-hidden reveal reveal-delay-3">
          <div className="grid grid-cols-4 gap-0 border-b border-[var(--border-light)] bg-[var(--bg-elevated)]">
            <div className="p-4 text-xs font-semibold text-[var(--muted-2)] uppercase tracking-wider font-body">
              Capability
            </div>
            {competitors.map((c, i) => (
              <div key={i} className={`p-4 text-center ${i === 2 ? 'bg-[var(--accent-subtle)]' : ''}`}>
                <div className="text-sm font-semibold font-body" style={{ color: c.color }}>
                  {c.name}
                </div>
                <div className="text-xs text-[var(--muted-2)] font-body">{c.tag}</div>
              </div>
            ))}
          </div>

          {features.map((feature, fi) => (
            <div
              key={fi}
              className={`grid grid-cols-4 gap-0 border-b border-[var(--border-light)] hover:bg-white/5 ${
                fi === features.length - 1 ? 'border-b-0' : ''
              }`}
            >
              <div className="p-3.5 text-sm text-[var(--muted)] font-body">{feature}</div>
              {competitors.map((c, ci) => (
                <div
                  key={ci}
                  className={`p-3.5 flex items-center justify-center ${ci === 2 ? 'bg-teal-900/20' : ''}`}
                >
                  <StatusIcon status={c.scores[fi]} />
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="text-center mt-10 reveal">
          <p className="text-[var(--muted)] mb-5 font-body max-w-xl mx-auto text-[0.95rem]">
            If you need the flexibility of integrations and the judgment of a strong operator — in software
            — that is the problem we focus on.
          </p>
          <a href="#waitlist" className="btn-primary inline-flex items-center gap-2">
            Join the waitlist
          </a>
        </div>
      </div>
    </section>
  )
}
