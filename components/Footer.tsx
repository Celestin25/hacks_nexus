import { Github, Linkedin, Twitter } from 'lucide-react'

const links = {
  Product: [
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Why NEXUS', href: '#why-nexus' },
    { label: 'Use Cases', href: '#use-cases' },
    { label: 'Get Early Access', href: '#waitlist' },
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

export default function Footer() {
  return (
    <footer className="relative bg-[#0A0818] border-t border-[#2EB9C2]/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#2EB9C2] to-[#A050CA] flex items-center justify-center shadow-lg shadow-[#2EB9C2]/20">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M8 1L14 4.5V11.5L8 15L2 11.5V4.5L8 1Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
                  <circle cx="8" cy="8" r="2" fill="white"/>
                </svg>
              </div>
              <span className="font-bold text-[15px] tracking-tight text-[#E8E8F0]">
                HACS <span className="text-[#2EB9C2]">NEXUS</span>
              </span>
            </div>
            <p className="text-[#6B6B8A] text-sm leading-relaxed mb-5">
              The Agentic Automation Architecture that connects your AI agents, tools, and teams
              into one profit-generating machine.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/Celestin25"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-[#ffffff06] border border-[#ffffff0a] flex items-center justify-center text-[#6B6B8A] hover:text-[#2EB9C2] hover:border-[#2EB9C2]/30 transition-all"
              >
                <Github size={14} />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-lg bg-[#ffffff06] border border-[#ffffff0a] flex items-center justify-center text-[#6B6B8A] hover:text-[#2EB9C2] hover:border-[#2EB9C2]/30 transition-all"
              >
                <Linkedin size={14} />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-lg bg-[#ffffff06] border border-[#ffffff0a] flex items-center justify-center text-[#6B6B8A] hover:text-[#2EB9C2] hover:border-[#2EB9C2]/30 transition-all"
              >
                <Twitter size={14} />
              </a>
            </div>
          </div>

          {/* Link groups */}
          {Object.entries(links).map(([group, items]) => (
            <div key={group}>
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#6B6B8A] mb-4">
                {group}
              </h4>
              <ul className="space-y-2.5">
                {items.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="text-sm text-[#8888AA] hover:text-[#2EB9C2] transition-colors"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="divider mb-6" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[#6B6B8A]">
            © {new Date().getFullYear()} HACS NEXUS. All rights reserved.
          </p>
          <p className="text-xs text-[#6B6B8A]">
            Built with Python, Next.js & collective intelligence
            <span className="text-[#2EB9C2] ml-2">⬡</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
