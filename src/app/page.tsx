'use client'

import { useState } from 'react'
import Link from 'next/link'
import { SignInButton, SignUpButton, SignedIn, SignedOut, UserButton } from '@clerk/nextjs'
import {
  Zap,
  Search,
  Mail,
  ArrowRight,
  Menu,
  X,
  Check,
  MessageSquare,
  Sparkles,
  ChevronRight,
  BarChart3,
} from 'lucide-react'

// ─── Data ─────────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
]

const STEPS = [
  {
    num: '01',
    icon: MessageSquare,
    title: 'Describe Your SaaS',
    body: 'Tell us about your product, target customer, and goals. Takes under 5 minutes.',
    color: 'from-blue-500 to-cyan-400',
    glow: '#3b82f6',
  },
  {
    num: '02',
    icon: Sparkles,
    title: 'AI Builds Your Playbook',
    body: 'Get a full 12-week go-to-market playbook tailored to your exact product and niche.',
    color: 'from-purple-500 to-blue-500',
    glow: '#8b5cf6',
  },
  {
    num: '03',
    icon: Search,
    title: 'Leads Found Automatically',
    body: 'AI finds and scores your ideal customers on LinkedIn — up to 500 qualified leads per month.',
    color: 'from-cyan-500 to-teal-400',
    glow: '#06b6d4',
  },
  {
    num: '04',
    icon: Mail,
    title: 'Outreach Sent While You Sleep',
    body: 'Personalized messages sent across LinkedIn and Email. Replies land in your unified inbox.',
    color: 'from-violet-500 to-purple-400',
    glow: '#7c3aed',
  },
]

const PLANS = [
  {
    name: 'Free',
    price: 0,
    desc: 'Explore the AI playbook',
    features: [
      'Mini AI Playbook (ICP + Positioning)',
      '2 sample AI-written messages',
      'Free AI models (Llama)',
      'No LinkedIn automation',
    ],
    cta: 'Get Started Free',
    href: '/signup',
    highlight: false,
  },
  {
    name: 'Starter',
    price: 49,
    desc: 'Launch your outreach',
    features: [
      'Full 12-week AI Playbook',
      '50 leads / month',
      '100 emails / month',
      'LinkedIn Invites + DMs',
      '2 active sequences',
      'Unified Inbox',
      'Claude Sonnet AI',
    ],
    cta: 'Start Starter',
    href: '/signup?plan=starter',
    highlight: false,
  },
  {
    name: 'Growth',
    price: 99,
    desc: 'Scale your acquisition',
    features: [
      'Adaptive AI Playbook',
      '150 leads / month',
      '500 emails / month',
      'LinkedIn + Follow-ups',
      '10 active sequences',
      '12 LinkedIn posts / month',
      'Weekly AI Insights',
      'Claude Sonnet AI',
    ],
    cta: 'Start Growing',
    href: '/signup?plan=growth',
    highlight: true,
  },
  {
    name: 'Scale',
    price: 199,
    desc: 'Maximum velocity',
    features: [
      'Adaptive + Competitor Intel',
      '500 leads / month',
      'Unlimited emails',
      'InMail + Multi-sequence',
      'Unlimited sequences',
      'Unlimited LinkedIn posts',
      'Priority AI Insights',
      'Claude Opus (best AI)',
      '3 LinkedIn accounts',
    ],
    cta: 'Go to Scale',
    href: '/signup?plan=scale',
    highlight: false,
  },
]

const FOOTER_LINKS = {
  Product: ['Features', 'How It Works', 'Pricing', 'Changelog'],
  Company: ['About', 'Blog', 'Careers', 'Press'],
  Resources: ['Documentation', 'Support', 'Status', 'API'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'],
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#050510] text-white overflow-x-hidden">

      {/* ── Ambient glow orbs ──────────────────────────────────── */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="absolute rounded-full"
          style={{
            width: 750, height: 750,
            top: '-18%', left: '20%',
            background: 'radial-gradient(circle, rgba(59,130,246,0.28) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: 550, height: 550,
            top: '45%', right: '-8%',
            background: 'radial-gradient(circle, rgba(139,92,246,0.20) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: 450, height: 450,
            bottom: '8%', left: '4%',
            background: 'radial-gradient(circle, rgba(6,182,212,0.15) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
      </div>

      {/* ── Grid background ────────────────────────────────────── */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative z-10">

        {/* ════════════════════════════ NAVBAR ══════════════════════════════ */}
        <nav className="sticky top-0 z-50 border-b border-white/[0.07] backdrop-blur-2xl bg-[#050510]/60">
          <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/40">
                <Zap size={18} className="text-white" fill="white" />
              </div>
              <span className="text-xl font-extrabold tracking-tight">
                Reach
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                  Forge
                </span>
              </span>
            </Link>

            {/* Desktop nav links */}
            <div className="hidden md:flex items-center gap-8">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
                >
                  {l.label}
                </a>
              ))}
            </div>

            {/* Desktop actions */}
            <div className="hidden md:flex items-center gap-3">
              <SignedOut>
                <SignInButton mode="modal">
                  <button className="text-sm text-gray-400 hover:text-white transition-colors px-4 py-2 rounded-lg hover:bg-white/5">
                    Sign In
                  </button>
                </SignInButton>
                <SignUpButton mode="modal">
                  <button className="group flex items-center gap-1.5 text-sm font-semibold px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 transition-all shadow-lg shadow-blue-600/25 hover:shadow-blue-500/40 hover:scale-[1.02]">
                    Create Free Account
                    <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </SignUpButton>
              </SignedOut>
              <SignedIn>
                <UserButton />
                <Link
                  href="/dashboard"
                  className="group flex items-center gap-1.5 text-sm font-semibold px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 transition-all shadow-lg shadow-blue-600/25 hover:shadow-blue-500/40 hover:scale-[1.02]"
                >
                  Go to Dashboard
                  <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </SignedIn>
            </div>

            {/* Mobile toggle */}
            <button
              className="md:hidden p-2 text-gray-400 hover:text-white transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

          {/* Mobile menu */}
          {menuOpen && (
            <div className="md:hidden border-t border-white/[0.07] bg-[#06061a]/95 backdrop-blur-2xl px-6 py-6 flex flex-col gap-5">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="text-gray-300 hover:text-white transition-colors text-base"
                  onClick={() => setMenuOpen(false)}
                >
                  {l.label}
                </a>
              ))}
              <div className="pt-4 flex flex-col gap-3 border-t border-white/[0.07]">
                <SignedOut>
                  <SignInButton mode="modal">
                    <button className="w-full text-center py-2.5 text-gray-400 hover:text-white text-sm">
                      Sign In
                    </button>
                  </SignInButton>
                  <SignUpButton mode="modal">
                    <button className="w-full text-center py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 font-semibold text-sm shadow-lg shadow-blue-600/25">
                      Create Free Account
                    </button>
                  </SignUpButton>
                </SignedOut>
                <SignedIn>
                  <Link
                    href="/dashboard"
                    className="w-full text-center py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 font-semibold text-sm shadow-lg shadow-blue-600/25"
                    onClick={() => setMenuOpen(false)}
                  >
                    Go to Dashboard
                  </Link>
                </SignedIn>
              </div>
            </div>
          )}
        </nav>

        {/* ════════════════════════════ HERO ════════════════════════════════ */}
        <section className="relative pt-28 pb-36 px-6 text-center">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/[0.08] text-blue-400 text-xs font-semibold tracking-wide uppercase mb-8">
            <Sparkles size={13} />
            AI-Powered Customer Acquisition Autopilot
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[1.06] mb-6 max-w-5xl mx-auto">
            Go From{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400">
              0 to 100+
            </span>
            <br />
            Customers.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400">
              On Autopilot.
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Tell us about your SaaS. We&apos;ll find your customers, write personalized messages,
            and send them —{' '}
            <span className="text-gray-200 font-semibold">while you sleep.</span>
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
            <SignedOut>
              <SignUpButton mode="modal">
                <button className="group flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 font-bold text-base transition-all shadow-2xl shadow-blue-600/30 hover:shadow-blue-500/50 hover:scale-[1.03] active:scale-[0.99]">
                  Start For Free
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </SignUpButton>
            </SignedOut>
            <SignedIn>
              <Link
                href="/dashboard"
                className="group flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 font-bold text-base transition-all shadow-2xl shadow-blue-600/30 hover:shadow-blue-500/50 hover:scale-[1.03] active:scale-[0.99]"
              >
                Go to Dashboard
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </SignedIn>
            <a
              href="#how-it-works"
              className="flex items-center gap-2 px-8 py-4 rounded-xl border border-white/[0.10] hover:border-white/[0.20] bg-white/[0.04] hover:bg-white/[0.07] text-gray-300 hover:text-white font-medium text-base transition-all"
            >
              See How It Works
              <ChevronRight size={18} />
            </a>
          </div>

          {/* Stats bar */}
          <div className="inline-flex flex-wrap justify-center gap-10 md:gap-16 px-10 py-7 rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-md">
            {[
              { value: '500+', label: 'SaaS Founders' },
              { value: '12%', label: 'Avg Reply Rate' },
              { value: '85%', label: 'Time Saved' },
              { value: '$0', label: 'To Get Started' },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                  {s.value}
                </div>
                <div className="text-xs text-gray-500 mt-1 font-medium tracking-wide">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ════════════════════════════ HOW IT WORKS ══════════════════════ */}
        <section id="how-it-works" className="py-28 px-6">
          <div className="max-w-7xl mx-auto">

            <div className="text-center mb-20">
              <p className="text-blue-400 text-xs font-bold tracking-[0.2em] uppercase mb-4">
                How It Works
              </p>
              <h2 className="text-4xl md:text-5xl font-black tracking-tight">
                Four steps to{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                  your first 100 customers
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {STEPS.map((step, i) => (
                <div
                  key={i}
                  className="relative group p-7 rounded-2xl border border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06] backdrop-blur-sm transition-all duration-300 hover:border-white/[0.16] hover:-translate-y-1 hover:shadow-2xl"
                  style={{ boxShadow: 'none' }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.boxShadow = `0 20px 60px ${step.glow}15`
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.boxShadow = 'none'
                  }}
                >
                  {/* Ghost step number */}
                  <div className="text-6xl font-black text-white/[0.04] absolute top-5 right-5 select-none leading-none">
                    {step.num}
                  </div>

                  {/* Icon */}
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-6 transition-transform group-hover:scale-110`}
                    style={{ boxShadow: `0 0 24px ${step.glow}50` }}
                  >
                    <step.icon size={22} className="text-white" />
                  </div>

                  <h3 className="text-base font-bold mb-3 leading-snug">{step.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{step.body}</p>

                  {/* Connector arrow */}
                  {i < STEPS.length - 1 && (
                    <div className="hidden lg:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 items-center">
                      <div className="w-8 h-px bg-gradient-to-r from-white/20 to-transparent" />
                      <ChevronRight size={14} className="text-white/20 -ml-1" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Bottom quote */}
            <div className="mt-16 text-center">
              <p className="text-gray-500 text-base italic max-w-2xl mx-auto">
                &ldquo;I spent 4 months building my SaaS. I have zero customers. I need someone to tell me WHO to contact,
                WHAT to say, and then just DO IT for me.&rdquo;
              </p>
              <p className="text-gray-600 text-sm mt-3 font-medium">— Every SaaS founder, ever</p>
            </div>
          </div>
        </section>

        {/* ════════════════════════════ PRICING ════════════════════════════ */}
        <section id="pricing" className="py-28 px-6">
          <div className="max-w-7xl mx-auto">

            <div className="text-center mb-20">
              <p className="text-blue-400 text-xs font-bold tracking-[0.2em] uppercase mb-4">
                Pricing
              </p>
              <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
                Start free.{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
                  Scale when ready.
                </span>
              </h2>
              <p className="text-gray-400 text-lg max-w-xl mx-auto">
                No contracts. Cancel anytime. Your first customers are waiting.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-start">
              {PLANS.map((plan) => (
                <div
                  key={plan.name}
                  className={`relative rounded-2xl p-6 flex flex-col transition-all duration-300 hover:-translate-y-1 ${
                    plan.highlight
                      ? 'border-2 border-blue-500/50 bg-gradient-to-b from-blue-950/50 to-[#050510]/80 shadow-2xl shadow-blue-500/10'
                      : 'border border-white/[0.08] bg-white/[0.03] hover:border-white/[0.16] hover:bg-white/[0.05]'
                  }`}
                >
                  {/* Popular badge */}
                  {plan.highlight && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-xs font-bold whitespace-nowrap shadow-xl shadow-blue-600/30">
                      <Sparkles size={11} />
                      Most Popular
                    </div>
                  )}

                  {/* Plan header */}
                  <div className="mb-7">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-base font-bold">{plan.name}</h3>
                      {plan.highlight && (
                        <span className="text-[10px] font-bold text-cyan-400 tracking-wider uppercase">Recommended</span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 mb-5">{plan.desc}</p>
                    <div className="flex items-end gap-1">
                      <span className="text-4xl font-black">${plan.price}</span>
                      <span className="text-gray-500 text-sm mb-1.5">/month</span>
                    </div>
                  </div>

                  {/* Features */}
                  <ul className="flex-1 space-y-3 mb-8">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-gray-300">
                        <Check
                          size={14}
                          className={`mt-0.5 shrink-0 ${plan.highlight ? 'text-cyan-400' : 'text-blue-500'}`}
                        />
                        {f}
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <SignedOut>
                    <SignUpButton mode="modal">
                      <button
                        className={`w-full text-center py-3 rounded-xl font-semibold text-sm transition-all hover:scale-[1.02] active:scale-[0.99] ${
                          plan.highlight
                            ? 'bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-lg shadow-blue-600/20 hover:shadow-blue-500/40'
                            : 'border border-white/[0.10] hover:border-white/[0.20] bg-white/[0.04] hover:bg-white/[0.08] text-gray-200 hover:text-white'
                        }`}
                      >
                        {plan.cta}
                      </button>
                    </SignUpButton>
                  </SignedOut>
                  <SignedIn>
                    <Link
                      href="/dashboard"
                      className={`block w-full text-center py-3 rounded-xl font-semibold text-sm transition-all hover:scale-[1.02] active:scale-[0.99] ${
                        plan.highlight
                          ? 'bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-lg shadow-blue-600/20 hover:shadow-blue-500/40'
                          : 'border border-white/[0.10] hover:border-white/[0.20] bg-white/[0.04] hover:bg-white/[0.08] text-gray-200 hover:text-white'
                      }`}
                    >
                      Go to Dashboard
                    </Link>
                  </SignedIn>
                </div>
              ))}
            </div>

            {/* Guarantee note */}
            <p className="text-center text-gray-600 text-sm mt-10">
              All paid plans include a 7-day free trial. No credit card required to start.
            </p>
          </div>
        </section>

        {/* ════════════════════════════ FOOTER ═════════════════════════════ */}
        <footer className="border-t border-white/[0.07] pt-20 pb-10 px-6">
          <div className="max-w-7xl mx-auto">

            <div className="grid grid-cols-2 md:grid-cols-6 gap-10 mb-16">

              {/* Brand col */}
              <div className="col-span-2">
                <Link href="/" className="flex items-center gap-2.5 mb-5">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/40">
                    <Zap size={18} className="text-white" fill="white" />
                  </div>
                  <span className="text-xl font-extrabold tracking-tight">
                    Reach
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                      Forge
                    </span>
                  </span>
                </Link>
                <p className="text-sm text-gray-500 leading-relaxed max-w-[200px] mb-6">
                  AI-powered customer acquisition autopilot for SaaS founders.
                </p>
                {/* Stats mini */}
                <div className="flex flex-col gap-2">
                  {[
                    { icon: BarChart3, text: '$30K+ MRR goal by Month 12' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-gray-600">
                      <item.icon size={12} className="text-blue-500" />
                      {item.text}
                    </div>
                  ))}
                </div>
              </div>

              {/* Link columns */}
              {Object.entries(FOOTER_LINKS).map(([title, links]) => (
                <div key={title}>
                  <h4 className="text-[10px] font-bold text-gray-400 tracking-[0.2em] uppercase mb-5">
                    {title}
                  </h4>
                  <ul className="space-y-3">
                    {links.map((l) => (
                      <li key={l}>
                        <a href="#" className="text-sm text-gray-500 hover:text-gray-200 transition-colors duration-200">
                          {l}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Bottom bar */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-white/[0.06]">
              <p className="text-sm text-gray-600">
                © 2026 ReachForge, Inc. All rights reserved.
              </p>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs text-gray-600">All systems operational</span>
              </div>
              <div className="flex items-center gap-6">
                {['Twitter', 'LinkedIn', 'GitHub'].map((s) => (
                  <a key={s} href="#" className="text-sm text-gray-600 hover:text-gray-300 transition-colors duration-200">
                    {s}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </footer>

      </div>
    </div>
  )
}
