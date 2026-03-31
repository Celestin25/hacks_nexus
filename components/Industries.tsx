'use client'

import { useEffect, useRef } from 'react'
import { HeartPulse, Banknote, Truck, Radio, Users } from 'lucide-react'
import { shouldReveal } from '@/lib/reveal'

const industries = [
  {
    icon: HeartPulse,
    name: 'HealthTech & Clinics',
    headline: 'Every patient message routed — instantly',
    desc: 'Appointment requests, referral forms, and follow-up reminders are read, classified, and actioned before a coordinator opens the inbox.',
    stat: '< 90 s',
    statLabel: 'average patient response window',
  },
  {
    icon: Banknote,
    name: 'Financial Services',
    headline: 'Onboarding and compliance — without the queue',
    desc: 'KYC checklists, document requests, and advisor follow-ups run in parallel. Compliance checks happen before a human ever sees the file.',
    stat: '60%',
    statLabel: 'reduction in onboarding touch time',
  },
  {
    icon: Truck,
    name: 'Logistics & Supply Chain',
    headline: 'Exceptions handled before customers notice',
    desc: 'Shipment delays, vendor alerts, and inventory thresholds are caught, escalated, and logged — across carriers and warehouses in one pass.',
    stat: '3×',
    statLabel: 'faster exception resolution',
  },
  {
    icon: Radio,
    name: 'Telecom & ISPs',
    headline: 'Churn signals acted on, not just flagged',
    desc: 'Usage drops, support spikes, and contract renewals trigger tailored outreach sequences — coordinated across CRM and support channels.',
    stat: '40%',
    statLabel: 'more at-risk accounts reached proactively',
  },
  {
    icon: Users,
    name: 'Recruitment & HR',
    headline: 'Every candidate tracked without spreadsheets',
    desc: 'Applications are scored, screeners are scheduled, and offer timelines are maintained across ATS and email — without coordinators chasing status.',
    stat: '5 hrs',
    statLabel: 'saved per hire in admin time',
  },
]

export default function Industries() {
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
    <section ref={sectionRef} id="industries" className="section border-b border-[var(--border-light)]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl mb-14 reveal">
          <p className="chip mb-3">Industries we serve</p>
          <h2 className="text-3xl md:text-4xl mb-4 font-semibold leading-tight">
            Operations that <span className="headline-accent">never stop</span> need automation that doesn&apos;t either
          </h2>
          <p className="text-[var(--muted)] text-lg font-body leading-relaxed">
            The signal-to-outcome problem repeats across every sector. We go deep in five of them — building
            agent workflows purpose-fit for how each industry actually communicates and closes work.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {industries.map((ind, i) => {
            const Icon = ind.icon
            return (
              <div
                key={i}
                className={`reveal reveal-delay-${(i % 3) + 1} rounded-sm p-6 bg-[var(--surface)] transition-all duration-200`}
                style={{ border: '1px solid var(--border-light)', borderLeft: '3px solid var(--accent)' }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-sm flex items-center justify-center border border-[var(--border-light)] bg-[var(--accent-subtle)] text-[var(--accent)] flex-shrink-0">
                    <Icon size={18} strokeWidth={1.75} />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted-2)] font-body">
                    {ind.name}
                  </p>
                </div>

                <h3 className="text-[1.05rem] font-semibold text-[var(--text)] mb-2 leading-snug font-body">
                  {ind.headline}
                </h3>

                <p className="text-sm text-[var(--muted)] leading-relaxed font-body mb-5">
                  {ind.desc}
                </p>

                <div className="pt-4 border-t border-[var(--border-light)]">
                  <span className="text-xl font-semibold text-[var(--accent)] font-body">{ind.stat}</span>
                  <span className="text-xs text-[var(--muted-2)] ml-2 font-body">{ind.statLabel}</span>
                </div>
              </div>
            )
          })}

          {/* Sixth tile: open invitation */}
          <div className="reveal reveal-delay-3 rounded-sm p-6 border border-dashed border-[var(--border)] bg-[var(--bg-alt)] flex flex-col justify-center items-start">
            <p className="text-sm font-semibold text-[var(--muted)] mb-2 font-body">Don&apos;t see your sector?</p>
            <p className="text-sm text-[var(--muted-2)] leading-relaxed font-body mb-4">
              If your team handles high-volume async communication across more than two tools, NEXUS likely fits.
            </p>
            <a href="#waitlist" className="text-sm font-semibold text-[var(--accent)] hover:underline font-body">
              Tell us your use case →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
