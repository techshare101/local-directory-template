'use client'

import { useLocale } from '@/lib/locale-context'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { TABLES } from '@/lib/tables'

export function EnquiryForm({ businessId, businessName }: { businessId: string; businessName: string }) {
  const es = useLocale().locale === 'es'
  const [sent, setSent] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [consent, setConsent] = useState(false)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!consent) return
    setBusy(true)
    setError(null)
    const fd = new FormData(e.currentTarget)
    try {
    const supabase = createClient()
    const { error: err } = await supabase.from(TABLES.enquiries).insert({
      business_id: businessId,
      name: String(fd.get('name') || ''),
      email: String(fd.get('email') || ''),
      phone: String(fd.get('phone') || ''),
      message: String(fd.get('message') || ''),
      consent,
    })
    if (err) throw err
    else setSent(true)
    } catch {
      setError(es ? 'No se pudo enviar. Inténtalo de nuevo.' : 'Unable to send. Please try again.')
    } finally { setBusy(false) }
  }

  if (sent) {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-sm text-emerald-800">
        {es ? 'Consulta registrada para' : 'Enquiry recorded for'} {businessName}. {es ? 'Para una respuesta directa, llama al negocio.' : 'For a direct response, call the business.'}
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-sm">
          {es ? 'Tu nombre' : 'Your name'}
          <input name="name" required className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
        </label>
        <label className="block text-sm">
          {es ? 'Correo electrónico' : 'Email'}
          <input name="email" type="email" required className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
        </label>
      </div>
      <label className="block text-sm">
        {es ? 'Teléfono (opcional)' : 'Phone (optional)'}
        <input name="phone" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
      </label>
      <label className="block text-sm">
        {es ? 'Mensaje' : 'Message'}
        <textarea name="message" rows={3} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
      </label>
      <label className="flex items-start gap-2 text-xs text-slate-600">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5"
        />
        {es ? 'Autorizo que se guarden mis datos y me contacten para responder a mi consulta.' : 'I agree to storage of my details and contact to answer my enquiry.'}
      </label>
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      <button
        type="submit"
        disabled={busy || !consent}
        className="w-full rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
      >
        {es ? (busy ? 'Enviando…' : 'Enviar consulta') : busy ? 'Sending…' : 'Send enquiry'}
      </button>
    </form>
  )
}
