'use client'

import { useState } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { ChevronDown } from 'lucide-react'

const chartData = [
  { day: '01', thisMonth: 4, lastMonth: 3 },
  { day: '02', thisMonth: 3, lastMonth: 5 },
  { day: '03', thisMonth: 7, lastMonth: 6 },
  { day: '04', thisMonth: 5, lastMonth: 4 },
  { day: '05', thisMonth: 6, lastMonth: 8 },
  { day: '06', thisMonth: 4, lastMonth: 5 },
  { day: '07', thisMonth: 5, lastMonth: 3 },
]

interface CustomTooltipProps {
  active?: boolean
  payload?: Array<{ value: number; dataKey: string }>
  label?: string
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-gray-900 text-white rounded-xl px-4 py-3 text-xs shadow-xl">
      <p className="font-semibold mb-2">
        {label ? `${label} May 2023` : ''}
      </p>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5">
          <span className="w-1 h-3 rounded-full bg-gray-800" />
          <span className="text-gray-400">This month</span>
          <span className="font-bold ml-1">{payload[0]?.value}h</span>
        </div>
      </div>
      {payload[1] && (
        <div className="flex items-center gap-1.5 mt-1">
          <span className="w-1 h-3 rounded-full bg-orange-400" />
          <span className="text-gray-400">Last month</span>
          <span className="font-bold ml-1">{payload[1]?.value}h</span>
        </div>
      )}
    </div>
  )
}

export default function PerformanceChart() {
  const [range] = useState('01-07 May')

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-gray-900">Performance</h2>
        <button className="inline-flex items-center gap-1.5 text-sm text-gray-500 border border-gray-200 rounded-full px-3.5 py-1.5 hover:bg-gray-50 transition-colors">
          {range}
          <ChevronDown size={14} />
        </button>
      </div>

      {/* Chart */}
      <div className="h-[260px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#9ca3af' }}
              dy={10}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#9ca3af' }}
              tickFormatter={(v) => `${v}h`}
              dx={-5}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="thisMonth"
              stroke="#1e293b"
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 5, fill: '#1e293b', stroke: '#fff', strokeWidth: 2 }}
            />
            <Line
              type="monotone"
              dataKey="lastMonth"
              stroke="#fb923c"
              strokeWidth={2}
              strokeDasharray="6 4"
              dot={false}
              activeDot={{ r: 4, fill: '#fb923c', stroke: '#fff', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
