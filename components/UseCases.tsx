'use client'

import { useEffect, useRef } from 'react'
import { ArrowRight } from 'lucide-react'

const cases = [
  {
    emoji: '🛒',
    industry: 'E-Commerce',
    color: '#2EB9C2',
    headline: 'Recover abandoned carts with AI-personalized outreach',
    scenario:
      'Customer abandons checkout → NEXUS detects the signal → AI crafts a personalized WhatsApp message with the exact product they left behind → Follows up via email 2 hours later if no response.',
    outcome: '34% higher cart recovery vs generic email blasts',
  },
  {
    emoji: '🚀',
    industry: 'SaaS Companies',
    color: '#A050CA',
    headline: 'Auto-qualify trials and route to sales instantly',
    scenario:
      'User signs up for free trial → NEXUS enriches their company data → AI scores their fit → High-value leads get a personal Slack message from your best sales rep within 60 seconds.',
    outcome: '5x faster lead-to-demo conversion',
  },
  {
    emoji: '🏢',
    industry: 'Professional Services',
    color: '#4278EC',
    headline: 'Never miss a high-value inquiry again',
    scenario:
      'A Fortune 500 company emails your generic contact form at 11 PM → NEXUS instantly reads it, identifies the opportunity size, logs it in CRM, alerts your senior partner on WhatsApp, and sends a personalized acknowledgment.',
    outcome: '100% response rate within 5 minutes, 24/7',
  },
  {
    emoji: '⚡',
    industry: 'Startups & SMBs',
    color: '#2EB9C2',
    headline: 'Compete with enterprise on a 2-person team',
    scenario:
      'A 2-person startup uses NEXUS as their virtual ops team. Every lead, every follow-up, every CRM update — handled automatically. They look and respond like a 20-person company.',
    outcome: 'Enterprise-grade operations without the headcount',
  },
]

export default function UseCases() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll('.reveal').forEach((el) => el.classList.add('revealed'))
          }
        })
      },
      { threshold: 0.08 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="use-cases"
      className="section relative"
      style={{
        background: 'radial-gradient(ellipse at 80% 50%, rgba(160,80,202,0.06) 0%, transparent 60%), #0A0818',
      }}
    >
      <div className="divider absolute top-0 inset-x-0" />
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <div className="chip mb-5 mx-auto w-fit">Use Cases</div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-5">
            Built for every business
            <br />
            that <span className="gradient-text">can't afford to miss</span> a lead
          </h2>
          <p className="text-[#8888AA] text-lg max-w-2xl mx-auto">
            Whether you're a 2-person startup or scaling SaaS, NEXUS adapts to your workflow —
            not the other way around.
          </p>
        </div>

        {/* Case cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {cases.map((c, i) => (
            <div
              key={i}
              className={`card rounded-2xl p-7 reveal reveal-delay-${(i % 2) + 1} group cursor-default`}
            >
              {/* Industry */}
              <div className="flex items-center gap-3 mb-5">
                <span className="text-2xl">{c.emoji}</span>
                <span
                  className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full"
                  style={{ background: `${c.color}18`, color: c.color, border: `1px solid ${c.color}30` }}
                >
                  {c.industry}
                </span>
              </div>

              <h3 className="text-xl font-bold text-[#E8E8F0] mb-3 leading-snug">
                {c.headline}
              </h3>

              {/* Scenario */}
              <div
                className="rounded-xl p-4 mb-4 text-sm text-[#8888AA] leading-relaxed"
                style={{ background: `${c.color}08`, border: `1px solid ${c.color}18` }}
              >
                <span className="text-xs font-semibold uppercase tracking-wider block mb-2" style={{ color: c.color }}>
                  Scenario
                </span>
                {c.scenario}
              </div>

              {/* Outcome */}
              <div className="flex items-center gap-2">
                <div
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ background: c.color }}
                />
                <span className="text-sm font-semibold" style={{ color: c.color }}>
                  {c.outcome}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="divider absolute bottom-0 inset-x-0" />
    </section>
  )
}
