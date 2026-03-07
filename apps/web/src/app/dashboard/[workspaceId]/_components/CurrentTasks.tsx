'use client'

import { MoreHorizontal } from 'lucide-react'

type TaskStatus = 'in-progress' | 'on-hold' | 'done'

interface Task {
  id: string
  title: string
  icon: string
  status: TaskStatus
  hours: string
}

const statusConfig: Record<TaskStatus, { label: string; dot: string }> = {
  'in-progress': { label: 'In progress', dot: 'bg-orange-400' },
  'on-hold':     { label: 'On hold',     dot: 'bg-blue-500'   },
  'done':        { label: 'Done',        dot: 'bg-emerald-500' },
}

const tasks: Task[] = [
  { id: '1', title: 'Product Review for UI8 Market', icon: '🔄', status: 'in-progress', hours: '4h'  },
  { id: '2', title: 'UX Research for Product',       icon: '🔍', status: 'on-hold',     hours: '8h'  },
  { id: '3', title: 'App design and development',    icon: '🎨', status: 'done',        hours: '32h' },
]

export default function CurrentTasks() {
  const donePercent = 30

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-bold text-gray-900">Current Tasks</h2>
          <span className="text-sm text-gray-400 font-medium">Done {donePercent}%</span>
        </div>
        <button className="text-sm text-gray-500 border border-gray-200 rounded-full px-3.5 py-1.5 hover:bg-gray-50 transition-colors">
          Week
        </button>
      </div>

      {/* Progress bar */}
      <div className="w-full h-1.5 rounded-full bg-gray-100 mb-6">
        <div
          className="h-full rounded-full bg-gray-900 transition-all"
          style={{ width: `${donePercent}%` }}
        />
      </div>

      {/* Tasks list */}
      <div className="flex flex-col gap-3">
        {tasks.map((task) => {
          const status = statusConfig[task.status]
          return (
            <div
              key={task.id}
              className="flex items-center gap-4 py-3 border-b border-gray-50 last:border-0"
            >
              {/* Icon */}
              <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-lg flex-shrink-0">
                {task.icon}
              </div>

              {/* Title */}
              <p className="flex-1 text-sm font-medium text-gray-900 truncate">
                {task.title}
              </p>

              {/* Status */}
              <div className="flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${status.dot}`} />
                <span className="text-xs text-gray-500 font-medium">{status.label}</span>
              </div>

              {/* Hours */}
              <div className="flex items-center gap-1.5 text-xs text-gray-400 w-12 justify-end">
                <span className="w-1.5 h-1.5 rounded-full bg-gray-300" />
                {task.hours}
              </div>

              {/* Menu */}
              <button className="text-gray-400 hover:text-gray-600 transition-colors">
                <MoreHorizontal size={16} />
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}
