'use client'

import { useEffect, useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { Zap, RefreshCw, AlertCircle } from 'lucide-react'
import { apiFetch } from '@/lib/api'

/**
 * Shown when the user is authenticated but no workspace exists yet.
 * Actively calls /api/onboarding/setup-workspace to create the workspace
 * on the fly, then redirects once ready.
 */
export default function WorkspaceLoadingPage() {
  const router  = useRouter()
  const [secs, setSecs] = useState(3)
  const [error, setError] = useState<string | null>(null)
  const attemptedSetup = useRef(false)

  // On mount, immediately try to create the workspace
  useEffect(() => {
    if (attemptedSetup.current) return
    attemptedSetup.current = true

    async function setupWorkspace() {
      try {
        const res = await apiFetch('/api/onboarding/setup-workspace', { method: 'POST' })
        const data = await res.json()

        if (data.workspaceId) {
          // Workspace created or already exists — redirect immediately
          router.replace(`/dashboard/${data.workspaceId}`)
          return
        }

        setError(data.error || 'Unknown error')
      } catch (err) {
        console.error('[loading] Setup failed:', err)
        setError('Failed to reach setup endpoint')
      }
    }

    setupWorkspace()
  }, [router])

  // Fallback: keep polling in case the first attempt fails
  useEffect(() => {
    const interval = setInterval(() => {
      setSecs((s) => {
        if (s <= 1) {
          router.refresh()
          router.push('/dashboard')
          return 3
        }
        return s - 1
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [router])

  return (
    <div className="min-h-screen bg-[#050510] text-white flex flex-col items-center justify-center px-6">

      {/* Ambient glow */}
      <div
        className="pointer-events-none fixed rounded-full"
        style={{
          width: 600, height: 600,
          top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      <div className="relative z-10 text-center max-w-md">
        {/* Logo */}
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-blue-500/30">
          <Zap size={24} className="text-white" fill="white" />
        </div>

        <h1 className="text-2xl font-black tracking-tight mb-3">
          Setting up your workspace&hellip;
        </h1>
        <p className="text-gray-500 text-sm mb-8 leading-relaxed">
          We&apos;re creating your workspace. This usually takes a second.
          Retrying in <span className="text-blue-400 font-semibold">{secs}s</span>
        </p>

        {/* Spinner */}
        <div className="flex justify-center mb-10">
          <RefreshCw size={20} className="text-blue-400 animate-spin" />
        </div>

        {/* Setup checklist for devs */}
        <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 text-left">
          <div className="flex items-center gap-2 mb-3 text-yellow-400 text-xs font-bold uppercase tracking-widest">
            <AlertCircle size={13} />
            If this keeps happening
          </div>
          <ol className="text-xs text-gray-500 space-y-2 list-decimal list-inside leading-relaxed">
            <li>
              Run the SQL migration in your{' '}
              <span className="text-gray-300">Supabase Dashboard → SQL Editor</span>
            </li>
            <li>
              In <span className="text-gray-300">Clerk Dashboard → Webhooks</span>, add an endpoint
              pointing to <code className="text-blue-400">/api/webhooks/clerk</code>
            </li>
            <li>
              Subscribe to the <span className="text-gray-300">user.created</span> event and paste the
              Signing Secret into{' '}
              <code className="text-blue-400">.env.local</code> as{' '}
              <code className="text-blue-400">CLERK_WEBHOOK_SECRET</code>
            </li>
            <li>
              For local dev, expose your server with{' '}
              <code className="text-gray-300">ngrok http 3000</code> and use the ngrok URL as the
              webhook endpoint
            </li>
          </ol>
        </div>
      </div>
    </div>
  )
}
