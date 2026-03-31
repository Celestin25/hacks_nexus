'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowRight, CheckCircle, AlertCircle, Loader2 } from 'lucide-react'
import { shouldReveal } from '@/lib/reveal'

type State = 'idle' | 'loading' | 'success' | 'error'

export default function Waitlist() {
  const sectionRef = useRef<HTMLElement>(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [state, setState] = useState<State>('idle')
  const [message, setMessage] = useState('')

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

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (state === 'loading') return

    setState('loading')
    setMessage('')

    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, company }),
      })
      const data = await res.json()

      if (!res.ok) {
        setState('error')
        setMessage(data.error || 'Something went wrong.')
      } else {
        setState('success')
        setMessage(data.message)
        setName('')
        setEmail('')
        setCompany('')
      }
    } catch {
      setState('error')
      setMessage('Network error. Please try again.')
    }
  }

  const inputClass =
    'w-full bg-[var(--bg-elevated)] border border-[var(--border)] rounded-sm px-4 py-3 text-[var(--text)] placeholder-[var(--muted-2)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/25 focus:border-[var(--accent)] transition-shadow text-sm font-body'

  return (
    <section ref={sectionRef} id="waitlist" className="section border-b border-[var(--border-light)]">
      <div className="max-w-xl mx-auto px-6">
        <div className="reveal mb-10 text-center">
          <p className="chip mb-3">Early access</p>
          <h2 className="text-3xl md:text-4xl mb-4 font-semibold leading-tight">
            See NEXUS on your <span className="headline-accent">own workflows</span>
          </h2>
          <p className="text-[var(--muted)] font-body leading-relaxed">
            Leave your details. We will follow up with a short conversation about fit — no broad mailing
            lists unless you ask for them.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mb-10 reveal reveal-delay-1 text-sm text-[var(--muted)] font-body">
          {['Beta access', 'No card required', 'Plain-language onboarding'].map((b) => (
            <div key={b} className="flex items-center gap-1.5">
              <CheckCircle size={14} className="text-[var(--accent)] shrink-0" strokeWidth={2} />
              {b}
            </div>
          ))}
        </div>

        {state === 'success' ? (
          <div className="card rounded-sm p-10 text-center reveal">
            <CheckCircle size={40} className="text-[var(--accent)] mx-auto mb-4" strokeWidth={1.75} />
            <h3 className="text-xl font-semibold text-[var(--text)] mb-2 font-body">Thank you</h3>
            <p className="text-[var(--muted)] font-body">{message}</p>
            <p className="text-sm text-[var(--muted-2)] mt-3 font-body">We will be in touch.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="card rounded-sm p-8 text-left reveal reveal-delay-2">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[var(--text)] mb-1.5 font-body">Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={inputClass}
                  autoComplete="name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[var(--text)] mb-1.5 font-body">
                  Work email <span className="text-[var(--accent)]">*</span>
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="you@company.com"
                  className={inputClass}
                  autoComplete="email"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[var(--text)] mb-1.5 font-body">Company</label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Optional"
                  className={inputClass}
                  autoComplete="organization"
                />
              </div>

              {state === 'error' && (
                <div className="flex items-center gap-2 text-sm text-red-400 bg-red-950/40 border border-red-800/50 rounded-sm px-4 py-3 font-body">
                  <AlertCircle size={16} className="shrink-0" />
                  {message}
                </div>
              )}

              <button
                type="submit"
                disabled={state === 'loading'}
                className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {state === 'loading' ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Sending…
                  </>
                ) : (
                  <>
                    Request access
                    <ArrowRight size={18} strokeWidth={2} />
                  </>
                )}
              </button>
            </div>

            <p className="text-xs text-[var(--muted-2)] text-center mt-4 font-body">
              We use your email only for this request and related follow-up.
            </p>
          </form>
        )}
      </div>
    </section>
  )
}
