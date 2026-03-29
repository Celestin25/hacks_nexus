'use client'

import { useEffect, useRef } from 'react'
import { Github, Linkedin, Globe } from 'lucide-react'

const members = [
  {
    name: 'Celestin Hakorimana',
    role: 'CEO & Architect',
    avatar: 'CH',
    color: '#2EB9C2',
    bio: 'Master\'s Candidate in Collective Intelligence at UM6P. Bridges deep technical implementation with the theoretical frameworks of Collective Intelligence — designing systems where human ingenuity meets AI efficiency.',
    credentials: [
      { icon: '🎓', text: 'MSc Collective Intelligence — UM6P' },
      { icon: '🏛️', text: 'BSc Software Engineering (ML) — ALU' },
      { icon: '💼', text: 'Full-Stack Developer — Andela' },
      { icon: '🔬', text: 'Research Assistant — Agriconserv' },
    ],
    skills: ['Python', 'API Integration', 'ML', 'System Architecture', 'Collective Intelligence'],
    links: {
      github: 'https://github.com/Celestin25',
      linkedin: '#',
    },
  },
]

const teamValues = [
  { icon: '⚙️', title: 'Engineers First', desc: 'We build, we don\'t theorize. Every feature ships.' },
  { icon: '🧠', title: 'AI-Augmented', desc: 'We use the tools we build. NEXUS runs our own ops.' },
  { icon: '🎯', title: 'Outcome Obsessed', desc: 'We measure success in revenue captured for customers.' },
]

export default function Team() {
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
    <section ref={sectionRef} id="team" className="section">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <div className="chip mb-5 mx-auto w-fit">The Team</div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-5">
            Built by engineers{' '}
            <span className="gradient-text">with business hunger</span>
          </h2>
          <p className="text-[#8888AA] text-lg max-w-2xl mx-auto">
            We aren't building a research project. We're building a product. Deep experience in
            Python, API integration, and ML — with the grit to turn complex systems into market dominance.
          </p>
        </div>

        {/* Member card */}
        {members.map((member, i) => (
          <div key={i} className="card rounded-2xl p-8 md:p-10 reveal reveal-delay-1 mb-10 max-w-3xl mx-auto">
            <div className="flex flex-col sm:flex-row items-start gap-6">
              {/* Avatar */}
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-extrabold flex-shrink-0 animate-float"
                style={{
                  background: `linear-gradient(135deg, ${member.color}30, #A050CA30)`,
                  border: `2px solid ${member.color}40`,
                  color: member.color,
                }}
              >
                {member.avatar}
              </div>

              <div className="flex-1">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div>
                    <h3 className="text-2xl font-bold text-[#E8E8F0]">{member.name}</h3>
                    <div
                      className="text-sm font-semibold mt-0.5"
                      style={{ color: member.color }}
                    >
                      {member.role}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {member.links.github && (
                      <a
                        href={member.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-9 h-9 rounded-lg bg-[#ffffff08] border border-[#ffffff10] flex items-center justify-center text-[#8888AA] hover:text-[#2EB9C2] hover:border-[#2EB9C2]/30 transition-all"
                      >
                        <Github size={16} />
                      </a>
                    )}
                    {member.links.linkedin && (
                      <a
                        href={member.links.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-9 h-9 rounded-lg bg-[#ffffff08] border border-[#ffffff10] flex items-center justify-center text-[#8888AA] hover:text-[#2EB9C2] hover:border-[#2EB9C2]/30 transition-all"
                      >
                        <Linkedin size={16} />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-[#8888AA] text-sm leading-relaxed mb-5">{member.bio}</p>

                {/* Credentials */}
                <div className="grid sm:grid-cols-2 gap-2 mb-5">
                  {member.credentials.map((c, ci) => (
                    <div
                      key={ci}
                      className="flex items-center gap-2 text-sm text-[#8888AA]"
                    >
                      <span>{c.icon}</span>
                      <span>{c.text}</span>
                    </div>
                  ))}
                </div>

                {/* Skills */}
                <div className="flex flex-wrap gap-2">
                  {member.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs px-2.5 py-1 rounded-full font-medium"
                      style={{
                        background: `${member.color}12`,
                        border: `1px solid ${member.color}25`,
                        color: member.color,
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Team values */}
        <div className="grid md:grid-cols-3 gap-5 reveal reveal-delay-2">
          {teamValues.map((v, i) => (
            <div key={i} className="card rounded-xl p-5 text-center">
              <div className="text-3xl mb-3">{v.icon}</div>
              <h4 className="font-bold text-[#E8E8F0] mb-1">{v.title}</h4>
              <p className="text-sm text-[#8888AA]">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
