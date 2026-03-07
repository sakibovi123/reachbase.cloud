'use client'

import type { ProjectFormData } from './CreateProjectWizard'

interface StepBasicInfoProps {
  data: ProjectFormData
  errors: Record<string, string>
  update: (partial: Partial<ProjectFormData>) => void
}

export default function StepBasicInfo({ data, errors, update }: StepBasicInfoProps) {
  return (
    <div className="space-y-5">
      <h2 className="text-lg font-semibold text-gray-900">Basic Information</h2>

      {/* Product Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Product Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={data.product_name}
          onChange={(e) => update({ product_name: e.target.value })}
          placeholder="e.g. ReachBase"
          maxLength={100}
          className={`w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 ${
            errors.product_name ? 'border-red-300' : 'border-gray-200'
          }`}
        />
        <div className="flex justify-between mt-1">
          {errors.product_name ? (
            <p className="text-xs text-red-500">{errors.product_name}</p>
          ) : (
            <span />
          )}
          <p className="text-xs text-gray-400">{data.product_name.length}/100</p>
        </div>
      </div>

      {/* Product URL */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Product URL <span className="text-gray-400 text-xs font-normal">(optional)</span>
        </label>
        <input
          type="url"
          value={data.product_url}
          onChange={(e) => update({ product_url: e.target.value })}
          placeholder="https://yourproduct.com"
          className={`w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 ${
            errors.product_url ? 'border-red-300' : 'border-gray-200'
          }`}
        />
        {errors.product_url && (
          <p className="text-xs text-red-500 mt-1">{errors.product_url}</p>
        )}
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Description <span className="text-red-500">*</span>
        </label>
        <textarea
          value={data.description}
          onChange={(e) => update({ description: e.target.value })}
          placeholder="What does your product do? Who is it for?"
          rows={4}
          maxLength={1000}
          className={`w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none ${
            errors.description ? 'border-red-300' : 'border-gray-200'
          }`}
        />
        <div className="flex justify-between mt-1">
          {errors.description ? (
            <p className="text-xs text-red-500">{errors.description}</p>
          ) : (
            <span />
          )}
          <p className="text-xs text-gray-400">{data.description.length}/1000</p>
        </div>
      </div>
    </div>
  )
}
