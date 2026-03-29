import { Github, Linkedin, Twitter } from 'lucide-react'

const links = {
  Product: [
    { label: 'How it works', href: '#how-it-works' },
    { label: 'Why NEXUS', href: '#why-nexus' },
    { label: 'Use cases', href: '#use-cases' },
    { label: 'Early access', href: '#waitlist' },
  ],
  Company: [
    { label: 'Team', href: '#team' },
    { label: 'About', href: '#' },
    { label: 'Blog', href: '#' },
  ],
  Connect: [
    { label: 'GitHub', href: 'https://github.com/Celestin25/-hacks_nexus' },
    { label: 'LinkedIn', href: '#' },
    { label: 'Twitter / X', href: '#' },
  ],
}

function LogoMark() {
  return (
    <div className="w-8 h-8 rounded-sm border border-[var(--border)] bg-[var(--bg-elevated)] flex items-center justify-center text-[var(--text)]">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
        <path
          d="M8 1L14 4.5V11.5L8 15L2 11.5V4.5L8 1Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="8" cy="8" r="2" fill="var(--accent)" />
      </svg>
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="relative bg-[var(--bg)] border-t border-[var(--border-light)] pt-14 pb-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <LogoMark />
              <span className="font-body font-semibold text-[15px] tracking-tight text-[var(--text)]">
                HACS <span className="text-[var(--accent)]">NEXUS</span>
              </span>
            </div>
            <p className="text-[var(--muted)] text-sm leading-relaxed mb-6 font-body">
              Middleware for judgment-heavy workflows — connecting the tools you already use without asking
              you to rip out your stack.
            </p>
            <div className="flex items-center gap-2">
              <a
                href="https://github.com/Celestin25"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-sm border border-[var(--border-light)] bg-[var(--bg-elevated)] flex items-center justify-center text-[var(--muted)] hover:text-[var(--text)] transition-colors"
                aria-label="GitHub"
              >
                <Github size={15} />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-sm border border-[var(--border-light)] bg-[var(--bg-elevated)] flex items-center justify-center text-[var(--muted)] hover:text-[var(--text)] transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={15} />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-sm border border-[var(--border-light)] bg-[var(--bg-elevated)] flex items-center justify-center text-[var(--muted)] hover:text-[var(--text)] transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={15} />
              </a>
            </div>
          </div>

          {Object.entries(links).map(([group, items]) => (
            <div key={group}>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--muted-2)] mb-4 font-body">
                {group}
              </h4>
              <ul className="space-y-2.5">
                {items.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="text-sm text-[var(--muted)] hover:text-[var(--text)] transition-colors font-body"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="divider mb-6" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[var(--muted-2)] font-body">
            © {new Date().getFullYear()} HACS NEXUS. All rights reserved.
          </p>
          <p className="text-xs text-[var(--muted-2)] font-body">Python · Next.js</p>
        </div>
      </div>
    </footer>
  )
}
