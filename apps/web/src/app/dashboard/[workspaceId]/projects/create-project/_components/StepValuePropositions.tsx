'use client'

import { Plus, Trash2 } from 'lucide-react'
import type { ProjectFormData } from './CreateProjectWizard'

interface StepValuePropositionsProps {
  data: ProjectFormData
  errors: Record<string, string>
  update: (partial: Partial<ProjectFormData>) => void
}

export default function StepValuePropositions({
  data,
  errors,
  update,
}: StepValuePropositionsProps) {
  const vps = data.value_propositions

  function setVP(index: number, value: string) {
    const next = [...vps]
    next[index] = value
    update({ value_propositions: next })
  }

  function addVP() {
    if (vps.length >= 5) return
    update({ value_propositions: [...vps, ''] })
  }

  function removeVP(index: number) {
    if (vps.length <= 1) return
    update({ value_propositions: vps.filter((_, i) => i !== index) })
  }

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Value Propositions</h2>
        <p className="text-sm text-gray-400 mt-1">
          What makes your product unique? Add up to 5 value propositions.
        </p>
      </div>

      <div className="space-y-3">
        {vps.map((vp, i) => (
          <div key={i}>
            <div className="flex items-start gap-2">
              <div className="flex-1">
                <div className="relative">
                  <input
                    type="text"
                    value={vp}
                    onChange={(e) => setVP(i, e.target.value)}
                    placeholder="e.g., Saves 10 hours/week on reporting"
                    maxLength={200}
                    className={`w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 ${
                      errors[`vp_${i}`] ? 'border-red-300' : 'border-gray-200'
                    }`}
                  />
                </div>
                <div className="flex justify-between mt-1">
                  {errors[`vp_${i}`] ? (
                    <p className="text-xs text-red-500">{errors[`vp_${i}`]}</p>
                  ) : (
                    <span />
                  )}
                  <p className="text-xs text-gray-400">{vp.length}/200</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => removeVP(i)}
                disabled={vps.length <= 1}
                className="mt-2 text-gray-300 hover:text-red-500 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {vps.length < 5 && (
        <button
          type="button"
          onClick={addVP}
          className="flex items-center gap-1.5 text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors"
        >
          <Plus size={16} />
          Add another
        </button>
      )}

      <p className="text-xs text-gray-400">
        {vps.filter((v) => v.trim()).length} of 5 value propositions added
        <span className="ml-1">(optional — you can skip this step)</span>
      </p>
    </div>
  )
}
