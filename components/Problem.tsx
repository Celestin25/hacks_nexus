'use client'

import { useEffect, useRef } from 'react'
import { AlertTriangle, Clock, DollarSign } from 'lucide-react'

const pains = [
  {
    icon: <Clock className="text-[#A050CA]" size={28} />,
    color: '#A050CA',
    title: 'Leads fall through the cracks',
    desc: 'A hot lead emails you at 9 AM. By the time someone manually logs it in the CRM and writes a follow-up, it\'s afternoon — and the competitor who responded in seconds already closed the deal.',
    stat: '78%',
    statLabel: 'of leads go cold within 1 hour',
  },
  {
    icon: <AlertTriangle className="text-[#E87040]" size={28} />,
    color: '#E87040',
    title: 'Your tools speak different languages',
    desc: 'Gmail doesn\'t talk to your CRM. Your CRM doesn\'t know about WhatsApp. ChatGPT has no idea what\'s in your spreadsheet. The "glue" holding it all together is humans copy-pasting — slow, expensive, and unscalable.',
    stat: '6hrs',
    statLabel: 'avg. daily time lost to manual data entry per employee',
  },
  {
    icon: <DollarSign className="text-[#2EB9C2]" size={28} />,
    color: '#2EB9C2',
    title: 'Passive tools can\'t think for you',
    desc: 'Zapier and Make move data — but they can\'t reason, decide, or adapt. When you need complex logic like "if the lead is enterprise-sized, CC the sales manager AND book a calendar slot", your automation falls apart.',
    stat: '$847B',
    statLabel: 'lost annually to poor sales follow-up globally',
  },
]

export default function Problem() {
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
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="section relative" id="problem">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <div className="chip mb-5 mx-auto w-fit">The Problem</div>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-5 tracking-tight">
            Companies leave{' '}
            <span className="gradient-text">money on the table</span>
            <br />every single day
          </h2>
          <p className="text-[#8888AA] text-lg max-w-2xl mx-auto">
            The gap between your tools isn't just annoying — it's bleeding your revenue.
            Here's how broken workflows cost you customers.
          </p>
        </div>

        {/* Pain cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {pains.map((pain, i) => (
            <div
              key={i}
              className={`card rounded-2xl p-7 reveal reveal-delay-${i + 1}`}
            >
              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                style={{ background: `${pain.color}18`, border: `1px solid ${pain.color}30` }}
              >
                {pain.icon}
              </div>

              {/* Stat */}
              <div
                className="text-3xl font-extrabold mb-1"
                style={{ color: pain.color }}
              >
                {pain.stat}
              </div>
              <div className="text-xs text-[#6B6B8A] mb-4">{pain.statLabel}</div>

              <h3 className="text-lg font-bold text-[#E8E8F0] mb-3">{pain.title}</h3>
              <p className="text-[#8888AA] text-sm leading-relaxed">{pain.desc}</p>
            </div>
          ))}
        </div>

        {/* Connector */}
        <div className="flex items-center justify-center mt-14 reveal">
          <div className="flex items-center gap-3 text-[#6B6B8A] text-sm">
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-[#2EB9C2]/40" />
            <span>The solution isn't more tools — it's a smarter connection between them</span>
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-[#2EB9C2]/40" />
          </div>
        </div>
      </div>
    </section>
  )
}
