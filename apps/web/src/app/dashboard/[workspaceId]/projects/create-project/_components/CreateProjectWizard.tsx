'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, ArrowRight, Check, Loader2 } from 'lucide-react'
import { apiFetch } from '@/lib/api'
import StepBasicInfo from './StepBasicInfo'
import StepCategoryStage from './StepCategoryStage'
import StepValuePropositions from './StepValuePropositions'

/* ── Types ──────────────────────────────────────────────────────────── */

export interface ProjectFormData {
  product_name: string
  product_url: string
  description: string
  category: string
  sub_category: string
  target_customer: string
  stage: string
  value_propositions: string[]
}

const INITIAL_DATA: ProjectFormData = {
  product_name: '',
  product_url: '',
  description: '',
  category: '',
  sub_category: '',
  target_customer: '',
  stage: '',
  value_propositions: [''],
}

const STEPS = [
  { label: 'Basic Info', description: 'Name & description' },
  { label: 'Category & Stage', description: 'Industry & growth stage' },
  { label: 'Value Props', description: 'What makes you unique' },
]

/* ── Component ──────────────────────────────────────────────────────── */

export default function CreateProjectWizard({
  workspaceId,
}: {
  workspaceId: string
}) {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [formData, setFormData] = useState<ProjectFormData>(INITIAL_DATA)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)

  /* ── Validation ──────────────────────────────────────────────────── */

  function validateStep(s: number): boolean {
    const errs: Record<string, string> = {}

    if (s === 0) {
      if (formData.product_name.length < 2 || formData.product_name.length > 100)
        errs.product_name = 'Product name must be 2–100 characters'
      if (formData.description.length < 50 || formData.description.length > 1000)
        errs.description = 'Description must be 50–1,000 characters'
      if (
        formData.product_url &&
        !/^https?:\/\/.+\..+/.test(formData.product_url)
      )
        errs.product_url = 'Enter a valid URL (https://…)'
    }

    if (s === 1) {
      if (!formData.category) errs.category = 'Please select a category'
      if (
        (formData.category === 'other' ||
          formData.category === 'specific_skill') &&
        !formData.sub_category.trim()
      )
        errs.sub_category = 'Please specify a sub-category'
      if (!formData.stage) errs.stage = 'Please select a stage'
      if (
        formData.target_customer &&
        (formData.target_customer.length < 20 ||
          formData.target_customer.length > 500)
      )
        errs.target_customer = 'Target customer must be 20–500 characters'
    }

    if (s === 2) {
      const nonEmpty = formData.value_propositions.filter((v) => v.trim())
      nonEmpty.forEach((v, i) => {
        if (v.length < 10 || v.length > 200)
          errs[`vp_${i}`] = 'Each value proposition must be 10–200 characters'
      })
    }

    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  /* ── Navigation ─────────────────────────────────────────────────── */

  function handleNext() {
    if (!validateStep(step)) return
    setStep((s) => Math.min(s + 1, STEPS.length - 1))
  }

  function handleBack() {
    setErrors({})
    setStep((s) => Math.max(s - 1, 0))
  }

  /* ── Submit ─────────────────────────────────────────────────────── */

  async function handleSubmit() {
    if (!validateStep(step)) return

    setSubmitting(true)
    try {
      const payload = {
        ...formData,
        workspace_id: workspaceId,
        value_propositions: formData.value_propositions.filter((v) => v.trim()),
        target_customer: formData.target_customer || null,
        product_url: formData.product_url || null,
        sub_category: formData.sub_category || null,
      }

      const res = await apiFetch('/api/projects', {
        method: 'POST',
        body: JSON.stringify(payload),
      })

      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error(body.error || 'Failed to create project')
      }

      router.push(`/dashboard/${workspaceId}/projects`)
      router.refresh()
    } catch (err) {
      setErrors({ submit: (err as Error).message })
    } finally {
      setSubmitting(false)
    }
  }

  /* ── Updater helper ────────────────────────────────────────────── */

  function update(partial: Partial<ProjectFormData>) {
    setFormData((prev) => ({ ...prev, ...partial }))
  }

  /* ── Render ─────────────────────────────────────────────────────── */

  return (
    <div>
      {/* Back link */}
      <button
        onClick={() => router.push(`/dashboard/${workspaceId}/projects`)}
        className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-600 mb-6 transition-colors"
      >
        <ArrowLeft size={16} />
        Back to Projects
      </button>

      <h1 className="text-2xl font-bold text-gray-900 mb-1">
        Create New Project
      </h1>
      <p className="text-sm text-gray-400 mb-8">
        Tell us about your product — takes about 3 minutes
      </p>

      {/* Step indicator */}
      <div className="flex items-center gap-2 mb-8">
        {STEPS.map((s, i) => (
          <div key={i} className="flex items-center gap-2">
            <div
              className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium transition-colors ${
                i < step
                  ? 'bg-blue-600 text-white'
                  : i === step
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-400'
              }`}
            >
              {i < step ? <Check size={16} /> : i + 1}
            </div>
            <div className="hidden sm:block">
              <p
                className={`text-sm font-medium ${
                  i <= step ? 'text-gray-900' : 'text-gray-400'
                }`}
              >
                {s.label}
              </p>
              <p className="text-xs text-gray-400">{s.description}</p>
            </div>
            {i < STEPS.length - 1 && (
              <div
                className={`w-8 lg:w-16 h-px mx-1 ${
                  i < step ? 'bg-blue-600' : 'bg-gray-200'
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Form card */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        {step === 0 && (
          <StepBasicInfo data={formData} errors={errors} update={update} />
        )}
        {step === 1 && (
          <StepCategoryStage data={formData} errors={errors} update={update} />
        )}
        {step === 2 && (
          <StepValuePropositions data={formData} errors={errors} update={update} />
        )}

        {/* Global error */}
        {errors.submit && (
          <p className="text-red-500 text-sm mt-4">{errors.submit}</p>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
          <button
            onClick={handleBack}
            disabled={step === 0}
            className="flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-gray-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ArrowLeft size={16} />
            Back
          </button>

          {step < STEPS.length - 1 ? (
            <button
              onClick={handleNext}
              className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors"
            >
              Next
              <ArrowRight size={16} />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors"
            >
              {submitting ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Creating…
                </>
              ) : (
                <>
                  <Check size={16} />
                  Create Project
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
