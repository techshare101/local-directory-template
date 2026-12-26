'use client'

import { useLocale } from '@/lib/locale-context'
import { localeNames } from '@/lib/locale'

export function LanguageToggle() {
  const { locale, setLocale } = useLocale()
  return (
    <div role="group" aria-label="Language / Idioma" className="flex shrink-0 rounded-xl border border-slate-200 bg-slate-50 p-0.5">
      {(['en', 'es'] as const).map(code => (
        <button type="button" key={code} lang={code} title={localeNames[code]}
          aria-label={localeNames[code]} aria-pressed={locale === code}
          onClick={() => setLocale(code)}
          className="inline-flex min-h-10 min-w-10 items-center justify-center gap-1.5 rounded-lg px-2 text-xs font-semibold text-slate-600 hover:bg-white focus-visible:outline-2 focus-visible:outline-emerald-700 aria-pressed:bg-white aria-pressed:text-emerald-800 aria-pressed:shadow-sm aria-pressed:ring-1 aria-pressed:ring-emerald-600">
          <svg aria-hidden="true" viewBox="0 0 30 20" width="24" height="16" className="rounded-sm shadow-sm">
            {code === 'en' ? <>
              <rect width="30" height="20" fill="white" />
              {Array.from({length:7}, (_,i) => <rect key={i} y={i*40/13} width="30" height={20/13} fill="#b22234" />)}
              <rect width="14" height={140/13} fill="#3c3b6e" />
              {Array.from({length:9}, (_,row) => Array.from({length:6-row%2}, (_,col) =>
                <circle key={row+'-'+col} cx={1.4+col*2.24+row%2*1.12} cy={1+row*1.1} r=".43" fill="white" />))}
            </> : <>
              <rect width="30" height="20" fill="#aa151b" />
              <rect y="5" width="30" height="10" fill="#f1bf00" />
              <path fill="#aa151b" d="M7 8h4v3q-2 3-4 0zM7 6l1 1 1-1 1 1 1-1v1.6H7z" />
              <path stroke="#fff" strokeWidth=".7" d="M6 8v5m6-5v5M9 8v4m-2-2h4" />
            </>}
          </svg>
          <span className="hidden sm:inline">{code.toUpperCase()}</span>
        </button>
      ))}
    </div>
  )
}
