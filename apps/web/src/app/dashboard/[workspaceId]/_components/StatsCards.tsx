'use client'

import { CheckCircle2, Clock, TrendingUp, TrendingDown } from 'lucide-react'

interface StatCardProps {
  icon: React.ReactNode
  label: string
  value: string
  change: string
  changeType: 'positive' | 'negative'
  changeLabel: string
}

function StatCard({ icon, label, value, change, changeType, changeLabel }: StatCardProps) {
  return (
    <div className="flex items-center gap-4 bg-white rounded-2xl border border-gray-100 px-5 py-4">
      <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-500 flex-shrink-0">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs text-gray-400 font-medium mb-0.5">{label}</p>
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold text-gray-900">{value}</span>
          <span
            className={`inline-flex items-center gap-0.5 text-xs font-semibold ${
              changeType === 'positive' ? 'text-emerald-500' : 'text-red-500'
            }`}
          >
            {changeType === 'positive' ? (
              <TrendingDown size={12} />
            ) : (
              <TrendingUp size={12} />
            )}
            {change}
          </span>
          <span className="text-xs text-gray-400">{changeLabel}</span>
        </div>
      </div>
    </div>
  )
}

export default function StatsCards() {
  const stats: StatCardProps[] = [
    {
      icon: <CheckCircle2 size={18} strokeWidth={1.8} />,
      label: 'Finished',
      value: '18',
      change: '+8',
      changeType: 'positive',
      changeLabel: 'tasks',
    },
    {
      icon: <Clock size={18} strokeWidth={1.8} />,
      label: 'Tracked',
      value: '31h',
      change: '-6',
      changeType: 'negative',
      changeLabel: 'hours',
    },
    {
      icon: <TrendingUp size={18} strokeWidth={1.8} />,
      label: 'Efficiency',
      value: '93%',
      change: '+12%',
      changeType: 'positive',
      changeLabel: '',
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {stats.map((stat) => (
        <StatCard key={stat.label} {...stat} />
      ))}
    </div>
  )
}
