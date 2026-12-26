'use client'

import { useLocale } from '@/lib/locale-context'

export function LanguageToggle() {
  const { locale, setLocale } = useLocale()
  const other = locale === 'en' ? 'es' : 'en'
  return (
    <button
      onClick={() => setLocale(other)}
      aria-label={`Switch language · Cambiar idioma`}
      className="shrink-0 rounded-lg border border-slate-300 px-2 py-2 text-sm font-semibold text-slate-700 transition hover:border-emerald-500 hover:text-emerald-700 sm:px-3"
    >
      <span className={locale === 'en' ? 'font-bold text-teal-900' : 'text-slate-500'}>EN</span>
      <span aria-hidden="true" className="mx-1 text-slate-300">/</span>
      <span className={locale === 'es' ? 'font-bold text-teal-900' : 'text-slate-500'}>ES</span>
    </button>
  )
}
