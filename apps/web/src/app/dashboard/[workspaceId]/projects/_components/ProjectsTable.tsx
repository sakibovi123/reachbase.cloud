'use client'

import { useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import {
  Plus,
  Search,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  ChevronDown,
} from 'lucide-react'

/* ── Types ──────────────────────────────────────────────────────────── */

type SortDir = 'asc' | 'desc' | null
type SortKey = 'product_name' | 'category' | 'stage' | 'created_at'

interface Product {
  id: string
  workspace_id: string
  product_name: string
  product_url: string | null
  description: string
  category: string
  sub_category: string | null
  target_customer: string | null
  stage: string
  value_propositions: string[]
  created_at: string
  updated_at: string
}

interface ProjectsTableProps {
  projects: Product[]
  workspaceId: string
}

/* ── Helpers ────────────────────────────────────────────────────────── */

const CATEGORY_LABELS: Record<string, string> = {
  saas: 'SaaS',
  e_commerce: 'E-commerce',
  fintech: 'FinTech',
  healthtech: 'HealthTech',
  edtech: 'EdTech',
  devtools: 'DevTools',
  martech: 'MarTech',
  specific_skill: 'Specific Skill',
  other: 'Other',
}

const STAGE_LABELS: Record<string, string> = {
  idea: 'Idea',
  mvp_beta: 'MVP / Beta',
  launched_no_revenue: 'Launched (no revenue)',
  launched_under_1k: 'Launched (<$1K MRR)',
  growing_1k_10k: 'Growing ($1K–$10K MRR)',
  scaling_10k_plus: 'Scaling ($10K+ MRR)',
}

const STAGE_COLORS: Record<string, string> = {
  idea: 'bg-gray-100 text-gray-700',
  mvp_beta: 'bg-yellow-100 text-yellow-700',
  launched_no_revenue: 'bg-blue-100 text-blue-700',
  launched_under_1k: 'bg-indigo-100 text-indigo-700',
  growing_1k_10k: 'bg-green-100 text-green-700',
  scaling_10k_plus: 'bg-emerald-100 text-emerald-700',
}

const PAGE_SIZE = 10

/* ── Component ──────────────────────────────────────────────────────── */

export default function ProjectsTable({ projects, workspaceId }: ProjectsTableProps) {
  const router = useRouter()

  const [search, setSearch] = useState('')
  const [sortKey, setSortKey] = useState<SortKey>('created_at')
  const [sortDir, setSortDir] = useState<SortDir>('desc')
  const [filterCategory, setFilterCategory] = useState<string>('all')
  const [filterStage, setFilterStage] = useState<string>('all')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  /* ── Derived data ───────────────────────────────────────────────── */

  const filtered = useMemo(() => {
    let list = [...projects]

    // Search
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(
        (p) =>
          p.product_name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      )
    }

    // Category filter
    if (filterCategory !== 'all') {
      list = list.filter((p) => p.category === filterCategory)
    }

    // Stage filter
    if (filterStage !== 'all') {
      list = list.filter((p) => p.stage === filterStage)
    }

    // Sort
    if (sortKey && sortDir) {
      list.sort((a, b) => {
        const aVal = (a as Record<string, unknown>)[sortKey] as string
        const bVal = (b as Record<string, unknown>)[sortKey] as string
        const cmp = aVal < bVal ? -1 : aVal > bVal ? 1 : 0
        return sortDir === 'asc' ? cmp : -cmp
      })
    }

    return list
  }, [projects, search, filterCategory, filterStage, sortKey, sortDir])

  const visible = filtered.slice(0, visibleCount)
  const hasMore = visibleCount < filtered.length

  /* ── Sort toggle ────────────────────────────────────────────────── */

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : d === 'desc' ? null : 'asc'))
      if (sortDir === null) setSortKey('created_at')
    } else {
      setSortKey(key)
      setSortDir('asc')
    }
  }

  function SortIcon({ col }: { col: SortKey }) {
    if (sortKey !== col || !sortDir)
      return <ArrowUpDown size={14} className="text-gray-300" />
    return sortDir === 'asc' ? (
      <ArrowUp size={14} className="text-blue-600" />
    ) : (
      <ArrowDown size={14} className="text-blue-600" />
    )
  }

  /* ── Render ─────────────────────────────────────────────────────── */

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Projects</h1>
          <p className="text-sm text-gray-400 mt-1">
            Manage and track all your product projects
          </p>
        </div>
        <button
          onClick={() =>
            router.push(`/dashboard/${workspaceId}/projects/create-project`)
          }
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm px-4 py-2.5 rounded-lg transition-colors"
        >
          <Plus size={16} />
          Create Project
        </button>
      </div>

      {/* Toolbar — Search + Filters */}
      <div className="flex flex-wrap items-center gap-3 mb-4">
        {/* Search */}
        <div className="relative flex-1 min-w-[220px] max-w-sm">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            placeholder="Search projects…"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setVisibleCount(PAGE_SIZE)
            }}
            className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
          />
        </div>

        {/* Category filter */}
        <div className="relative">
          <select
            value={filterCategory}
            onChange={(e) => {
              setFilterCategory(e.target.value)
              setVisibleCount(PAGE_SIZE)
            }}
            className="appearance-none text-sm border border-gray-200 rounded-lg pl-3 pr-8 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-600"
          >
            <option value="all">All Categories</option>
            {Object.entries(CATEGORY_LABELS).map(([val, label]) => (
              <option key={val} value={val}>
                {label}
              </option>
            ))}
          </select>
          <ChevronDown
            size={14}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          />
        </div>

        {/* Stage filter */}
        <div className="relative">
          <select
            value={filterStage}
            onChange={(e) => {
              setFilterStage(e.target.value)
              setVisibleCount(PAGE_SIZE)
            }}
            className="appearance-none text-sm border border-gray-200 rounded-lg pl-3 pr-8 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-600"
          >
            <option value="all">All Stages</option>
            {Object.entries(STAGE_LABELS).map(([val, label]) => (
              <option key={val} value={val}>
                {label}
              </option>
            ))}
          </select>
          <ChevronDown
            size={14}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50/60">
                <th className="text-left font-medium text-gray-500 px-4 py-3 border-r border-gray-200">
                  <button
                    onClick={() => toggleSort('product_name')}
                    className="flex items-center gap-1.5 hover:text-gray-700"
                  >
                    Name <SortIcon col="product_name" />
                  </button>
                </th>
                <th className="text-left font-medium text-gray-500 px-4 py-3 border-r border-gray-200">
                  Description
                </th>
                <th className="text-left font-medium text-gray-500 px-4 py-3 border-r border-gray-200">
                  <button
                    onClick={() => toggleSort('category')}
                    className="flex items-center gap-1.5 hover:text-gray-700"
                  >
                    Category <SortIcon col="category" />
                  </button>
                </th>
                <th className="text-left font-medium text-gray-500 px-4 py-3 border-r border-gray-200">
                  <button
                    onClick={() => toggleSort('stage')}
                    className="flex items-center gap-1.5 hover:text-gray-700"
                  >
                    Stage <SortIcon col="stage" />
                  </button>
                </th>
                <th className="text-left font-medium text-gray-500 px-4 py-3">
                  <button
                    onClick={() => toggleSort('created_at')}
                    className="flex items-center gap-1.5 hover:text-gray-700"
                  >
                    Created <SortIcon col="created_at" />
                  </button>
                </th>
              </tr>
            </thead>
            <tbody>
              {visible.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="text-center py-16 text-gray-400"
                  >
                    {projects.length === 0
                      ? 'No projects yet. Create your first project to get started.'
                      : 'No projects match your filters.'}
                  </td>
                </tr>
              ) : (
                visible.map((project, idx) => (
                  <tr
                    key={project.id}
                    className={`border-b border-gray-200 hover:bg-gray-50/50 transition-colors cursor-pointer ${
                      idx === visible.length - 1 && !hasMore ? 'border-b-0' : ''
                    }`}
                  >
                    <td className="px-4 py-3 border-r border-gray-200 font-medium text-gray-900 max-w-[200px]">
                      <div className="truncate">{project.product_name}</div>
                      {project.product_url && (
                        <div className="text-xs text-blue-500 truncate mt-0.5">
                          {project.product_url}
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3 border-r border-gray-200 text-gray-600 max-w-[300px]">
                      <div className="truncate">{project.description}</div>
                    </td>
                    <td className="px-4 py-3 border-r border-gray-200 text-gray-600 whitespace-nowrap">
                      {CATEGORY_LABELS[project.category] ?? project.category}
                      {project.sub_category && (
                        <span className="text-gray-400 text-xs ml-1">
                          ({project.sub_category})
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 border-r border-gray-200 whitespace-nowrap">
                      <span
                        className={`inline-block text-xs font-medium px-2.5 py-1 rounded-full ${
                          STAGE_COLORS[project.stage] ?? 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {STAGE_LABELS[project.stage] ?? project.stage}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-500 whitespace-nowrap">
                      {new Date(project.created_at).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Load more */}
        {hasMore && (
          <div className="border-t border-gray-200 px-4 py-3 flex items-center justify-between bg-gray-50/40">
            <span className="text-xs text-gray-400">
              Showing {visible.length} of {filtered.length} projects
            </span>
            <button
              onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              Load more
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
