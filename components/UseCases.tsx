'use client'

import { useEffect, useRef } from 'react'
import { shouldReveal } from '@/lib/reveal'

const cases = [
  {
    industry: 'E-commerce',
    headline: 'Recover more revenue from abandoned carts',
    scenario:
      'A shopper leaves mid-checkout. NEXUS triggers a short, product-specific follow-up on the channel you allow, then a single email if there is still no reply — timed to how your team already sells.',
    outcome: 'Higher recovery than one-size discount blasts',
  },
  {
    industry: 'SaaS',
    headline: 'Qualify trials and route to sales without a queue',
    scenario:
      'A trial signs up. Enrichment and fit scoring run in the background. The right rep gets a concise brief in the tool they live in — not a chain of forwards.',
    outcome: 'Shorter path from signup to a real conversation',
  },
  {
    industry: 'Professional services',
    headline: 'Treat serious inbound as serious inbound',
    scenario:
      'A note arrives outside business hours. The thread is read, summarized, logged, and the relevant partner is notified with enough context to respond with confidence.',
    outcome: 'Consistent first response when it matters',
  },
  {
    industry: 'Lean teams',
    headline: 'Operate above your headcount',
    scenario:
      'Small teams use NEXUS as operational glue: fewer manual status checks, fewer "did anyone see this?" moments, cleaner handoffs.',
    outcome: 'The same stack, with less administrative drag',
  },
]

export default function UseCases() {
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
    <section ref={sectionRef} id="use-cases" className="section border-b border-[var(--border-light)]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl mb-14 reveal">
          <p className="chip mb-3">Use cases</p>
          <h2 className="text-3xl md:text-4xl mb-4 font-semibold leading-tight">
            Where teams feel the gap <span className="headline-accent">first</span>
          </h2>
          <p className="text-[var(--muted)] text-lg font-body leading-relaxed">
            The specifics change by industry, but the pattern repeats: signals arrive in one place, context
            lives in another, and someone is expected to stitch it together by hand.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {cases.map((c, i) => (
            <div key={i} className={`card rounded-sm p-7 reveal reveal-delay-${(i % 2) + 1}`}>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted-2)] mb-3 font-body">
                {c.industry}
              </p>

              <h3 className="text-lg font-semibold text-[var(--text)] mb-3 leading-snug font-body">
                {c.headline}
              </h3>

              <div className="rounded-sm p-4 mb-4 text-sm text-[var(--muted)] leading-relaxed font-body bg-[var(--bg)] border border-[var(--border-light)]">
                <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text)] block mb-2 font-body">
                  Scenario
                </span>
                {c.scenario}
              </div>

              <p className="text-sm font-semibold text-[var(--text)] font-body">{c.outcome}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
