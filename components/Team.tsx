'use client'

import { useEffect, useRef } from 'react'
import { Github, Linkedin } from 'lucide-react'
import { shouldReveal } from '@/lib/reveal'

const members = [
  {
    name: 'Celestin Hakorimana',
    role: 'CEO & Architect',
    avatar: 'CH',
    bio: 'Master\'s candidate in collective intelligence at UM6P. Focuses on implementations where organizational knowledge and automation meet — systems that stay legible to the people who run them.',
    credentials: [
      'MSc Collective Intelligence — UM6P',
      'BSc Software Engineering (ML) — ALU',
      'Full-stack developer — Andela',
      'Research assistant — Agriconserv',
    ],
    skills: ['Python', 'API integration', 'ML', 'System architecture', 'Collective intelligence'],
    links: {
      github: 'https://github.com/Celestin25',
      linkedin: '#',
    },
  },
]

const teamValues = [
  { title: 'Engineers first', desc: 'We ship. Roadmaps earn their keep against real constraints.' },
  { title: 'Operators in the loop', desc: 'Automation should reduce noise, not hide responsibility.' },
  { title: 'Outcomes over demos', desc: 'We care whether the workflow holds up on a busy Tuesday.' },
]

export default function Team() {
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
    <section ref={sectionRef} id="team" className="section section-muted">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl mb-14 reveal">
          <p className="chip mb-3">Team</p>
          <h2 className="text-3xl md:text-4xl mb-4 font-semibold leading-tight">
            People who build for <span className="headline-accent">discipline</span>, not slides
          </h2>
          <p className="text-[var(--muted)] text-lg font-body leading-relaxed">
            The product reflects a bias toward maintainable systems and clear ownership — the kind of work
            you need when software touches customer-facing timing.
          </p>
        </div>

        {members.map((member, i) => (
          <div key={i} className="card rounded-sm p-8 md:p-10 reveal reveal-delay-1 mb-10 max-w-3xl">
            <div className="flex flex-col sm:flex-row items-start gap-6">
              <div className="w-20 h-20 rounded-sm flex items-center justify-center text-xl font-semibold flex-shrink-0 border border-[var(--border-light)] bg-[var(--bg)] text-[var(--text)] font-body">
                {member.avatar}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div>
                    <h3 className="text-xl font-semibold text-[var(--text)] font-body">{member.name}</h3>
                    <div className="text-sm font-semibold mt-0.5 text-[var(--accent)] font-body">{member.role}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    {member.links.github && (
                      <a
                        href={member.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-9 h-9 rounded-sm bg-[var(--bg)] border border-[var(--border-light)] flex items-center justify-center text-[var(--muted)] hover:text-[var(--text)] transition-colors"
                        aria-label="GitHub"
                      >
                        <Github size={16} />
                      </a>
                    )}
                    {member.links.linkedin && (
                      <a
                        href={member.links.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-9 h-9 rounded-sm bg-[var(--bg)] border border-[var(--border-light)] flex items-center justify-center text-[var(--muted)] hover:text-[var(--text)] transition-colors"
                        aria-label="LinkedIn"
                      >
                        <Linkedin size={16} />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-[var(--muted)] text-sm leading-relaxed mb-5 font-body">{member.bio}</p>

                <ul className="grid sm:grid-cols-2 gap-2 mb-5 text-sm text-[var(--muted)] font-body list-disc list-inside marker:text-[var(--muted-2)]">
                  {member.credentials.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {member.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs px-2.5 py-1 rounded-sm font-medium font-body border border-[var(--border-light)] bg-[var(--bg)] text-[var(--muted)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}

        <div className="grid md:grid-cols-3 gap-5 reveal reveal-delay-2">
          {teamValues.map((v) => (
            <div key={v.title} className="card rounded-sm p-5">
              <h4 className="font-semibold text-[var(--text)] mb-1 font-body">{v.title}</h4>
              <p className="text-sm text-[var(--muted)] font-body leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
