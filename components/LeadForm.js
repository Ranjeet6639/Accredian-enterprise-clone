'use client'

import { useState } from 'react'
import { Loader2, CheckCircle2 } from 'lucide-react'

const initialState = { name: '', workEmail: '', company: '', teamSize: '' }

export default function LeadForm() {
  const [form, setForm] = useState(initialState)
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [error, setError] = useState('')

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('loading')
    setError('')

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data?.message || 'Something went wrong. Please try again.')
      }

      setStatus('success')
      setForm(initialState)
    } catch (err) {
      setStatus('error')
      setError(err.message)
    }
  }

  if (status === 'success') {
    return (
      <div className="card flex flex-col items-center gap-3 p-10 text-center">
        <CheckCircle2 className="h-10 w-10 text-emerald-400" />
        <h3 className="text-lg font-semibold">Thanks — we&apos;ll be in touch!</h3>
        <p className="text-sm text-white/55">
          A member of our enterprise team will reach out within 1 business day to schedule
          your demo.
        </p>
        <button onClick={() => setStatus('idle')} className="btn-secondary mt-2 text-sm">
          Submit another request
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="card grid grid-cols-1 gap-4 p-6 sm:grid-cols-2 sm:p-8">
      <Field label="Full name" name="name" value={form.name} onChange={handleChange} required />
      <Field
        label="Work email"
        name="workEmail"
        type="email"
        value={form.workEmail}
        onChange={handleChange}
        required
      />
      <Field label="Company" name="company" value={form.company} onChange={handleChange} required />
      <Field
        label="Team size"
        name="teamSize"
        value={form.teamSize}
        onChange={handleChange}
        placeholder="e.g. 50-100"
      />

      {status === 'error' && (
        <p className="sm:col-span-2 text-sm text-red-400">{error}</p>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="btn-primary sm:col-span-2 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === 'loading' && <Loader2 className="h-4 w-4 animate-spin" />}
        {status === 'loading' ? 'Sending...' : 'Book a Demo'}
      </button>
    </form>
  )
}

function Field({ label, name, type = 'text', value, onChange, required, placeholder }) {
  return (
    <label className="flex flex-col gap-1.5 text-left">
      <span className="text-xs font-medium text-white/60">{label}</span>
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        className="rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm text-white placeholder:text-white/30 outline-none transition-colors focus:border-brand-400"
      />
    </label>
  )
}
