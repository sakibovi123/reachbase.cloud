'use client'

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  AreaChart,
  Area,
} from 'recharts'

/* ── Productivity Score (Donut) ──────────────────────────────────────────── */

const donutData = [
  { name: 'Completed', value: 68 },
  { name: 'Remaining', value: 32 },
]
const DONUT_COLORS = ['#1e293b', '#e5e7eb']

export function ProductivityScore() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 flex flex-col">
      <h3 className="text-sm font-bold text-gray-900 mb-1">Productivity Score</h3>
      <p className="text-xs text-gray-400 mb-4">Based on weekly tasks</p>
      <div className="flex-1 flex items-center justify-center relative">
        <div className="w-[160px] h-[160px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={donutData}
                cx="50%"
                cy="50%"
                innerRadius={52}
                outerRadius={72}
                paddingAngle={3}
                dataKey="value"
                startAngle={90}
                endAngle={-270}
                stroke="none"
              >
                {donutData.map((_, idx) => (
                  <Cell key={idx} fill={DONUT_COLORS[idx]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          {/* Center label */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">68%</p>
              <p className="text-[10px] text-gray-400">Score</p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center gap-5 mt-3">
        <div className="flex items-center gap-1.5 text-xs text-gray-500">
          <span className="w-2 h-2 rounded-full bg-gray-900" />
          Completed
        </div>
        <div className="flex items-center gap-1.5 text-xs text-gray-500">
          <span className="w-2 h-2 rounded-full bg-gray-200" />
          Remaining
        </div>
      </div>
    </div>
  )
}

/* ── Weekly Activity (Bar Chart) ─────────────────────────────────────────── */

const weeklyData = [
  { day: 'Mon', hours: 6 },
  { day: 'Tue', hours: 8 },
  { day: 'Wed', hours: 5 },
  { day: 'Thu', hours: 9 },
  { day: 'Fri', hours: 7 },
  { day: 'Sat', hours: 3 },
  { day: 'Sun', hours: 2 },
]

export function WeeklyActivity() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-bold text-gray-900 mb-0.5">Weekly Activity</h3>
          <p className="text-xs text-gray-400">Hours logged per day</p>
        </div>
        <span className="text-xs text-gray-400 border border-gray-200 rounded-full px-2.5 py-1">
          This week
        </span>
      </div>
      <div className="flex-1 h-[180px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={weeklyData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: '#9ca3af' }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: '#9ca3af' }}
              tickFormatter={(v) => `${v}h`}
            />
            <Tooltip
              contentStyle={{
                background: '#1e293b',
                border: 'none',
                borderRadius: 10,
                color: '#fff',
                fontSize: 12,
              }}
              formatter={(value: number) => [`${value}h`, 'Hours']}
              cursor={{ fill: '#f8fafc' }}
            />
            <Bar dataKey="hours" fill="#1e293b" radius={[6, 6, 0, 0]} barSize={28} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

/* ── Task Completion Trend (Area Chart) ──────────────────────────────────── */

const trendData = [
  { week: 'W1', completed: 12, target: 15 },
  { week: 'W2', completed: 18, target: 15 },
  { week: 'W3', completed: 14, target: 15 },
  { week: 'W4', completed: 22, target: 15 },
  { week: 'W5', completed: 19, target: 15 },
  { week: 'W6', completed: 25, target: 15 },
]

export function TaskCompletionTrend() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-bold text-gray-900 mb-0.5">Task Completion</h3>
          <p className="text-xs text-gray-400">Completed vs target</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            Completed
          </div>
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <span className="w-2 h-2 rounded-full bg-gray-300" />
            Target
          </div>
        </div>
      </div>
      <div className="flex-1 h-[180px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={trendData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="completedGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
            <XAxis
              dataKey="week"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: '#9ca3af' }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: '#9ca3af' }}
            />
            <Tooltip
              contentStyle={{
                background: '#1e293b',
                border: 'none',
                borderRadius: 10,
                color: '#fff',
                fontSize: 12,
              }}
            />
            <Area
              type="monotone"
              dataKey="completed"
              stroke="#3b82f6"
              strokeWidth={2}
              fill="url(#completedGrad)"
            />
            <Area
              type="monotone"
              dataKey="target"
              stroke="#d1d5db"
              strokeWidth={1.5}
              strokeDasharray="5 4"
              fill="none"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
