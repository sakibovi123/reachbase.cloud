'use client'

import type { ProjectFormData } from './CreateProjectWizard'

interface StepCategoryStageProps {
  data: ProjectFormData
  errors: Record<string, string>
  update: (partial: Partial<ProjectFormData>) => void
}

const CATEGORIES = [
  { value: 'saas', label: 'SaaS' },
  { value: 'e_commerce', label: 'E-commerce' },
  { value: 'fintech', label: 'FinTech' },
  { value: 'healthtech', label: 'HealthTech' },
  { value: 'edtech', label: 'EdTech' },
  { value: 'devtools', label: 'DevTools' },
  { value: 'martech', label: 'MarTech' },
  { value: 'specific_skill', label: 'Specific Skill' },
  { value: 'other', label: 'Other' },
]

const STAGES = [
  { value: 'idea', label: 'Idea' },
  { value: 'mvp_beta', label: 'MVP / Beta' },
  { value: 'launched_no_revenue', label: 'Launched (no revenue)' },
  { value: 'launched_under_1k', label: 'Launched (<$1K MRR)' },
  { value: 'growing_1k_10k', label: 'Growing ($1K–$10K MRR)' },
  { value: 'scaling_10k_plus', label: 'Scaling ($10K+ MRR)' },
]

export default function StepCategoryStage({ data, errors, update }: StepCategoryStageProps) {
  return (
    <div className="space-y-5">
      <h2 className="text-lg font-semibold text-gray-900">Category & Stage</h2>

      {/* Niche / Industry */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Niche / Industry <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-3 gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              type="button"
              onClick={() =>
                update({
                  category: cat.value,
                  sub_category:
                    cat.value !== 'other' && cat.value !== 'specific_skill'
                      ? ''
                      : data.sub_category,
                })
              }
              className={`px-3 py-2 text-sm rounded-lg border transition-colors text-left ${
                data.category === cat.value
                  ? 'border-blue-500 bg-blue-50 text-blue-700 font-medium'
                  : 'border-gray-200 text-gray-600 hover:border-gray-300'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
        {errors.category && (
          <p className="text-xs text-red-500 mt-1">{errors.category}</p>
        )}
      </div>

      {/* Sub-category (when Other or Specific Skill) */}
      {(data.category === 'other' || data.category === 'specific_skill') && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            {data.category === 'specific_skill' ? 'Specify your skill' : 'Specify your industry'}{' '}
            <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={data.sub_category}
            onChange={(e) => update({ sub_category: e.target.value })}
            placeholder={
              data.category === 'specific_skill'
                ? 'e.g. UI/UX Design, Data Engineering'
                : 'e.g. AgriTech, LegalTech'
            }
            className={`w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 ${
              errors.sub_category ? 'border-red-300' : 'border-gray-200'
            }`}
          />
          {errors.sub_category && (
            <p className="text-xs text-red-500 mt-1">{errors.sub_category}</p>
          )}
        </div>
      )}

      {/* Target Customer */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Target Customer{' '}
          <span className="text-gray-400 text-xs font-normal">(optional)</span>
        </label>
        <textarea
          value={data.target_customer}
          onChange={(e) => update({ target_customer: e.target.value })}
          placeholder="Describe your ideal customer (role, company size, industry)"
          rows={3}
          maxLength={500}
          className={`w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none ${
            errors.target_customer ? 'border-red-300' : 'border-gray-200'
          }`}
        />
        <div className="flex justify-between mt-1">
          {errors.target_customer ? (
            <p className="text-xs text-red-500">{errors.target_customer}</p>
          ) : (
            <span />
          )}
          <p className="text-xs text-gray-400">{data.target_customer.length}/500</p>
        </div>
      </div>

      {/* Stage */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Stage <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-2 gap-2">
          {STAGES.map((s) => (
            <button
              key={s.value}
              type="button"
              onClick={() => update({ stage: s.value })}
              className={`px-3 py-2 text-sm rounded-lg border transition-colors text-left ${
                data.stage === s.value
                  ? 'border-blue-500 bg-blue-50 text-blue-700 font-medium'
                  : 'border-gray-200 text-gray-600 hover:border-gray-300'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
        {errors.stage && (
          <p className="text-xs text-red-500 mt-1">{errors.stage}</p>
        )}
      </div>
    </div>
  )
}
