'use client'

import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Why NEXUS', href: '#why-nexus' },
  { label: 'Use cases', href: '#use-cases' },
  { label: 'Industries', href: '#industries' },
  { label: 'Team', href: '#team' },
]

function LogoMark() {
  return (
    <div className="w-8 h-8 rounded-sm border border-[var(--border)] bg-[var(--bg-elevated)] flex items-center justify-center text-[var(--text)]">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className="text-[inherit]">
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

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled ? 'bg-[var(--bg-elevated)]/95 backdrop-blur-sm border-b border-[var(--border-light)]' : 'bg-[var(--bg)]/80 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-[4.25rem] flex items-center justify-between">
        <a href="#" className="flex items-center gap-2.5">
          <LogoMark />
          <span className="font-body font-semibold text-[15px] tracking-tight text-[var(--text)]">
            HACS <span className="text-[var(--accent)]">NEXUS</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-10">
          {links.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="text-sm text-[var(--muted)] hover:text-[var(--text)] transition-colors font-body"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a href="#waitlist" className="btn-primary text-sm py-2.5 px-5 inline-block">
            Early access
          </a>
        </div>

        <button
          type="button"
          className="md:hidden text-[var(--text)] p-2 -mr-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div
        className={`md:hidden overflow-hidden transition-all duration-200 ${
          open ? 'max-h-[22rem] border-b border-[var(--border-light)]' : 'max-h-0'
        }`}
      >
        <div className="bg-[var(--bg-elevated)] px-6 py-5 flex flex-col gap-3">
          {links.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={() => setOpen(false)}
              className="text-sm text-[var(--muted)] py-1 font-body"
            >
              {label}
            </a>
          ))}
          <a
            href="#waitlist"
            onClick={() => setOpen(false)}
            className="btn-primary text-sm py-3 text-center inline-block mt-2"
          >
            Early access
          </a>
        </div>
      </div>
    </header>
  )
}
