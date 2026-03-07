'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { X } from 'lucide-react'

export default function WelcomeCard() {
  const [visible, setVisible] = useState(true)
  const router = useRouter()
  const { workspaceId } = useParams<{ workspaceId: string }>()

  if (!visible) return null

  return (
    <div className="bg-white w-full rounded-2xl border border-gray-100 p-6 mb-8 relative">
      <button
        onClick={() => setVisible(false)}
        className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
      >
        <X size={20} />
      </button>
      <div className="flex flex-col items-center justify-center text-center py-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Let&apos;s build your customer acquisition strategy
        </h2>
        <p className="text-sm text-gray-400 mb-6 max-w-md">
          Answer a few questions about your SaaS — takes ~3 minutes
        </p>
        <button
          onClick={() => router.push(`/dashboard/${workspaceId}/projects/create-project`)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2.5 rounded-lg transition-colors"
        >
          Get Started
        </button>
      </div>
    </div>
  )
}
