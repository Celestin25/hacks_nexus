'use client'

import { useEffect, useRef } from 'react'
import { Radio, BrainCircuit, Rocket } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: <Radio size={26} className="text-[#2EB9C2]" />,
    color: '#2EB9C2',
    title: 'Capture Signals',
    subtitle: 'NEXUS listens everywhere',
    desc: 'NEXUS watches your inboxes, webhooks, forms, and APIs in real time. When a lead emails you, submits a form, or a deal changes status — NEXUS catches the signal instantly, no polling, no delays.',
    tools: ['Gmail', 'Slack', 'Webhooks', 'Forms', 'APIs'],
    example: '"A hot lead just emailed enquiring about your enterprise plan."',
  },
  {
    number: '02',
    icon: <BrainCircuit size={26} className="text-[#A050CA]" />,
    color: '#A050CA',
    title: 'Build Collective Intelligence',
    subtitle: 'Agents collaborate, not just automate',
    desc: 'This is where NEXUS differs from Zapier. Multiple specialized AI agents collaborate — one enriches the lead data, another checks CRM history, another decides the best follow-up strategy. They work together as a collective system.',
    tools: ['ChatGPT', 'Claude', 'CRM Lookup', 'Data Enrichment', 'Decision Engine'],
    example: '"Lead is enterprise-tier, no prior contact. Routing to senior sales + personalizing outreach."',
  },
  {
    number: '03',
    icon: <Rocket size={26} className="text-[#4278EC]" />,
    color: '#4278EC',
    title: 'Drive Outcomes',
    subtitle: 'Automated actions, real results',
    desc: 'NEXUS executes across every tool simultaneously. The CRM gets updated, the personalized WhatsApp lands in seconds, the calendar invite goes out, the sales manager gets briefed — all before you\'ve finished your morning coffee.',
    tools: ['WhatsApp', 'HubSpot', 'Calendly', 'Email', 'Slack Alerts'],
    example: '"Done. CRM updated, WhatsApp sent, meeting booked. Zero manual steps."',
  },
]

export default function HowItWorks() {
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
      id="how-it-works"
      className="section relative overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at 50% 0%, rgba(46,185,194,0.06) 0%, transparent 60%), #0A0818',
      }}
    >
      {/* Top divider */}
      <div className="divider absolute top-0 inset-x-0" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20 reveal">
          <div className="chip mb-5 mx-auto w-fit">How It Works</div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-5">
            The NEXUS Stack: <span className="gradient-text">Three steps</span>
            <br />from signal to sale
          </h2>
          <p className="text-[#8888AA] text-lg max-w-2xl mx-auto">
            Unlike passive pipes that just move data, NEXUS thinks, decides, and acts —
            turning every signal into a coordinated business outcome.
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-8">
          {steps.map((step, i) => (
            <div
              key={i}
              className={`card rounded-2xl p-8 md:p-10 reveal reveal-delay-${i + 1} relative overflow-hidden`}
            >
              {/* Ambient glow */}
              <div
                className="absolute top-0 right-0 w-64 h-64 rounded-full blur-[80px] pointer-events-none opacity-40"
                style={{ background: `${step.color}18`, transform: 'translate(30%, -30%)' }}
              />

              <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
                {/* Left: content */}
                <div>
                  <div className="flex items-center gap-4 mb-5">
                    {/* Step number */}
                    <span
                      className="text-5xl font-black opacity-15 select-none"
                      style={{ color: step.color }}
                    >
                      {step.number}
                    </span>
                    {/* Icon badge */}
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${step.color}18`, border: `1px solid ${step.color}35` }}
                    >
                      {step.icon}
                    </div>
                    <div>
                      <div className="text-xs font-medium uppercase tracking-widest" style={{ color: step.color }}>
                        {step.subtitle}
                      </div>
                      <h3 className="text-2xl font-bold text-[#E8E8F0]">{step.title}</h3>
                    </div>
                  </div>

                  <p className="text-[#8888AA] leading-relaxed mb-6">{step.desc}</p>

                  {/* Integrations */}
                  <div className="flex flex-wrap gap-2">
                    {step.tools.map((tool) => (
                      <span
                        key={tool}
                        className="text-xs px-3 py-1.5 rounded-full font-medium"
                        style={{
                          background: `${step.color}12`,
                          border: `1px solid ${step.color}25`,
                          color: step.color,
                        }}
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right: example output */}
                <div
                  className="rounded-xl p-5 font-mono text-sm"
                  style={{ background: '#0D0B1E', border: `1px solid ${step.color}20` }}
                >
                  {/* Terminal header */}
                  <div className="flex items-center gap-1.5 mb-4">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
                    <span className="ml-2 text-[#6B6B8A] text-xs">nexus.log</span>
                  </div>
                  {/* Log lines */}
                  <div className="space-y-1.5">
                    <div className="text-[#6B6B8A]">
                      <span style={{ color: step.color }}>[ {step.number} ] </span>
                      NEXUS ▶ {step.title.toUpperCase()}
                    </div>
                    <div className="text-[#8888AA]">────────────────────────────</div>
                    <div className="text-[#E8E8F0] leading-relaxed">
                      {step.example}
                    </div>
                    <div className="flex items-center gap-1 mt-3">
                      <div
                        className="w-1.5 h-1.5 rounded-full animate-pulse"
                        style={{ background: step.color }}
                      />
                      <span className="text-[#6B6B8A] text-xs">Processing...</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Connector to next step */}
              {i < steps.length - 1 && (
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 z-20">
                  <div className="w-8 h-8 rounded-full bg-[#12102A] border border-[#2EB9C2]/20 flex items-center justify-center">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#2EB9C2" strokeWidth="2" strokeLinecap="round">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="divider absolute bottom-0 inset-x-0" />
    </section>
  )
}
