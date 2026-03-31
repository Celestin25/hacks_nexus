'use client'

import { useEffect, useRef } from 'react'
import { Radio, BrainCircuit, Rocket } from 'lucide-react'
import { shouldReveal } from '@/lib/reveal'

const steps = [
  {
    number: '01',
    icon: Radio,
    title: 'Capture signals',
    subtitle: 'Continuous listening',
    desc: 'NEXUS ties into inboxes, forms, webhooks, and APIs. When something meaningful happens — a new inquiry, a status change, a reply — the system records it in one place.',
  },
  {
    number: '02',
    icon: BrainCircuit,
    title: 'Apply judgment',
    subtitle: 'Agents with context',
    desc: 'Several specialized agents can collaborate: enrich the record, check history, choose the next step, and draft messaging that matches your standards — not generic templates.',
  },
  {
    number: '03',
    icon: Rocket,
    title: 'Execute outcomes',
    subtitle: 'Write-backs to real systems',
    desc: 'Updates land in the CRM, messages go out on the right channel, calendars reflect new holds, and stakeholders see what happened — without someone retyping the story.',
  },
]

export default function HowItWorks() {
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
    <section ref={sectionRef} id="how-it-works" className="section relative border-b border-[var(--border-light)]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl mb-16 reveal">
          <p className="chip mb-3">How it works</p>
          <h2 className="text-3xl md:text-4xl mb-4 font-semibold leading-tight">
            From signal to outcome in <span className="headline-accent">three steps</span>
          </h2>
          <p className="text-[var(--muted)] text-lg font-body leading-relaxed">
            NEXUS is designed for teams that have outgrown brittle rules but cannot rip out their existing
            stack. The pattern stays the same: observe, reason together, then act everywhere it counts.
          </p>
        </div>

        <div className="space-y-6">
          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <div
                key={i}
                className={`card rounded-sm p-8 md:p-10 reveal reveal-delay-${i + 1}`}
              >
                <div className="grid md:grid-cols-[1fr_minmax(0,1.1fr)] gap-10 items-start">
                  <div>
                    <div className="flex items-start gap-4 mb-5">
                      <span className="text-4xl font-semibold text-[var(--border)] tabular-nums select-none leading-none">
                        {step.number}
                      </span>
                      <div className="w-11 h-11 rounded-sm flex items-center justify-center flex-shrink-0 border border-[var(--border-light)] bg-[var(--bg)] text-[var(--muted-2)]">
                        <Icon size={22} strokeWidth={1.75} />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted-2)] mb-1 font-body">
                          {step.subtitle}
                        </p>
                        <h3 className="text-xl font-semibold text-[var(--text)] font-body">{step.title}</h3>
                      </div>
                    </div>
                    <p className="text-[var(--muted)] leading-relaxed font-body text-[1.02rem]">{step.desc}</p>
                  </div>

                  <aside className="border-l-2 border-[var(--border)] pl-6 py-1">
                    <p className="text-sm font-semibold text-[var(--text)] mb-2 font-body">What customers ask for</p>
                    <p className="text-sm text-[var(--muted)] leading-relaxed font-body italic">
                      {i === 0 &&
                        '"We need to know about every serious inbound within seconds — not when someone checks email."'}
                      {i === 1 &&
                        '"Our follow-up has to reflect who the person is, not a one-size blast."'}
                      {i === 2 &&
                        "\"If it doesn't update Salesforce and notify the right person, it didn't happen.\""}
                    </p>
                  </aside>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
