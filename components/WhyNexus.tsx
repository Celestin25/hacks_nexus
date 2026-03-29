'use client'

import { useEffect, useRef } from 'react'
import { Check, X, Minus } from 'lucide-react'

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
    name: 'Dumb Pipes',
    tag: 'Zapier, Make',
    color: '#6B6B8A',
    scores: ['no', 'no', 'yes', 'partial', 'yes', 'no', 'no', 'partial'],
  },
  {
    name: 'Walled Gardens',
    tag: 'Salesforce, Microsoft',
    color: '#6B6B8A',
    scores: ['partial', 'no', 'no', 'yes', 'no', 'partial', 'partial', 'yes'],
  },
  {
    name: 'HACS NEXUS',
    tag: 'The intelligent layer',
    color: '#2EB9C2',
    scores: ['yes', 'yes', 'yes', 'yes', 'yes', 'yes', 'yes', 'yes'],
  },
]

function StatusIcon({ status }: { status: Status }) {
  if (status === 'yes')
    return <Check size={16} className="text-[#2EB9C2]" />
  if (status === 'partial')
    return <Minus size={16} className="text-[#FEBC2E]" />
  return <X size={16} className="text-[#6B6B8A]" />
}

export default function WhyNexus() {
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
    <section ref={sectionRef} id="why-nexus" className="section">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <div className="chip mb-5 mx-auto w-fit">Why NEXUS</div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-5">
            We sit in the{' '}
            <span className="gradient-text">intelligent middle</span>
          </h2>
          <p className="text-[#8888AA] text-lg max-w-2xl mx-auto">
            Zapier can't think. Salesforce won't play nice with your stack.
            NEXUS is the only solution that combines intelligence with flexibility.
          </p>
        </div>

        {/* Two-column context */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {/* Dumb pipes */}
          <div className="card rounded-2xl p-6 reveal reveal-delay-1 border-[#6B6B8A]/20">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#6B6B8A]/10 border border-[#6B6B8A]/20 flex items-center justify-center flex-shrink-0 text-lg">
                🔧
              </div>
              <div>
                <h3 className="font-bold text-[#E8E8F0] mb-1">Dumb Pipes <span className="text-[#6B6B8A] font-normal text-sm">(Zapier, Make)</span></h3>
                <p className="text-[#8888AA] text-sm leading-relaxed">
                  Great for simple triggers but break down when you need complex decisions.
                  They require <em>you</em> to be the engineer, and they can't reason — only route.
                  When the logic gets complex, you're on your own.
                </p>
              </div>
            </div>
          </div>

          {/* Walled gardens */}
          <div className="card rounded-2xl p-6 reveal reveal-delay-2 border-[#6B6B8A]/20">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#6B6B8A]/10 border border-[#6B6B8A]/20 flex items-center justify-center flex-shrink-0 text-lg">
                🏰
              </div>
              <div>
                <h3 className="font-bold text-[#E8E8F0] mb-1">Walled Gardens <span className="text-[#6B6B8A] font-normal text-sm">(Salesforce, Microsoft)</span></h3>
                <p className="text-[#8888AA] text-sm leading-relaxed">
                  They want you locked into their ecosystem. They don't play nice with the
                  cheap, flexible stack modern startups actually use. Switching costs are
                  massive and the IT overhaul alone kills smaller teams.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Comparison table */}
        <div className="card rounded-2xl overflow-hidden reveal reveal-delay-3">
          {/* Table header */}
          <div className="grid grid-cols-4 gap-0 border-b border-[#2EB9C2]/10">
            <div className="p-5 text-sm font-medium text-[#6B6B8A] uppercase tracking-wider">
              Capability
            </div>
            {competitors.map((c, i) => (
              <div
                key={i}
                className={`p-5 text-center ${i === 2 ? 'bg-[#2EB9C2]/06' : ''}`}
              >
                <div
                  className="text-sm font-bold"
                  style={{ color: c.color }}
                >
                  {c.name}
                </div>
                <div className="text-xs text-[#6B6B8A]">{c.tag}</div>
              </div>
            ))}
          </div>

          {/* Rows */}
          {features.map((feature, fi) => (
            <div
              key={fi}
              className={`grid grid-cols-4 gap-0 border-b border-[#2EB9C2]/06 transition-colors hover:bg-[#2EB9C2]/03 ${
                fi === features.length - 1 ? 'border-b-0' : ''
              }`}
            >
              <div className="p-4 text-sm text-[#8888AA]">{feature}</div>
              {competitors.map((c, ci) => (
                <div
                  key={ci}
                  className={`p-4 flex items-center justify-center ${ci === 2 ? 'bg-[#2EB9C2]/04' : ''}`}
                >
                  <StatusIcon status={c.scores[fi]} />
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* CTA nudge */}
        <div className="text-center mt-10 reveal">
          <p className="text-[#8888AA] mb-4">
            NEXUS is the only solution that sits intelligently between your tools — no lock-in, no engineers required.
          </p>
          <a href="#waitlist" className="btn-primary inline-flex items-center gap-2">
            Join the Waitlist
          </a>
        </div>
      </div>
    </section>
  )
}
