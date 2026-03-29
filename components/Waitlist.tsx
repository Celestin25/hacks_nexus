'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowRight, CheckCircle, AlertCircle, Loader2 } from 'lucide-react'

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

  return (
    <section
      ref={sectionRef}
      id="waitlist"
      className="section relative overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at 50% 50%, rgba(46,185,194,0.08) 0%, transparent 65%), #0A0818',
      }}
    >
      <div className="divider absolute top-0 inset-x-0" />

      {/* Background accent */}
      <div className="absolute inset-0 grid-bg opacity-60 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#2EB9C2]/05 blur-[120px] pointer-events-none" />

      <div className="relative max-w-2xl mx-auto px-6 text-center">
        {/* Header */}
        <div className="reveal mb-10">
          <div className="chip mb-5 mx-auto w-fit">Get Early Access</div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-5">
            Stop losing leads.
            <br />
            <span className="gradient-text">Start scaling with NEXUS.</span>
          </h2>
          <p className="text-[#8888AA] text-lg">
            Join the waitlist and be among the first to access the Agentic Automation Architecture
            that turns your disconnected tools into a profit machine.
          </p>
        </div>

        {/* Benefits row */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-10 reveal reveal-delay-1">
          {['Free during beta', 'No credit card', 'Cancel anytime', 'Early-bird pricing locked'].map((b) => (
            <div key={b} className="flex items-center gap-1.5 text-sm text-[#8888AA]">
              <CheckCircle size={13} className="text-[#2EB9C2]" />
              {b}
            </div>
          ))}
        </div>

        {/* Form */}
        {state === 'success' ? (
          <div className="card rounded-2xl p-10 text-center reveal">
            <CheckCircle size={48} className="text-[#2EB9C2] mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-[#E8E8F0] mb-2">You're on the list!</h3>
            <p className="text-[#8888AA]">{message}</p>
            <p className="text-sm text-[#6B6B8A] mt-3">We'll reach out with exclusive early access details.</p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="card rounded-2xl p-8 text-left reveal reveal-delay-2"
          >
            <div className="space-y-4">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-[#8888AA] mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Celestin Hakorimana"
                  className="w-full bg-[#0D0B1E] border border-[#2EB9C2]/20 rounded-xl px-4 py-3 text-[#E8E8F0] placeholder-[#4A4A6A] focus:outline-none focus:border-[#2EB9C2]/60 transition-colors text-sm"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-[#8888AA] mb-1.5">
                  Work Email <span className="text-[#2EB9C2]">*</span>
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="you@yourcompany.com"
                  className="w-full bg-[#0D0B1E] border border-[#2EB9C2]/20 rounded-xl px-4 py-3 text-[#E8E8F0] placeholder-[#4A4A6A] focus:outline-none focus:border-[#2EB9C2]/60 transition-colors text-sm"
                />
              </div>

              {/* Company */}
              <div>
                <label className="block text-sm font-medium text-[#8888AA] mb-1.5">
                  Company / Project
                </label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Acme Corp"
                  className="w-full bg-[#0D0B1E] border border-[#2EB9C2]/20 rounded-xl px-4 py-3 text-[#E8E8F0] placeholder-[#4A4A6A] focus:outline-none focus:border-[#2EB9C2]/60 transition-colors text-sm"
                />
              </div>

              {/* Error message */}
              {state === 'error' && (
                <div className="flex items-center gap-2 text-sm text-red-400 bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-3">
                  <AlertCircle size={15} />
                  {message}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={state === 'loading'}
                className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {state === 'loading' ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Joining...
                  </>
                ) : (
                  <>
                    Join the Waitlist
                    <ArrowRight size={18} />
                  </>
                )}
              </button>
            </div>

            <p className="text-xs text-[#6B6B8A] text-center mt-4">
              We respect your privacy. No spam, ever. Unsubscribe anytime.
            </p>
          </form>
        )}

        {/* Social proof */}
        <p className="text-sm text-[#6B6B8A] mt-8 reveal">
          Join forward-thinking teams already on the waitlist
        </p>
      </div>

      <div className="divider absolute bottom-0 inset-x-0" />
    </section>
  )
}
