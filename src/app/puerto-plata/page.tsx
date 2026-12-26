import Link from 'next/link'
import { getLocale } from '@/lib/server-locale'
import { localizePath } from '@/lib/locale'
import { destinations } from '@/lib/destinations'

export async function generateMetadata() {
  return { title: (await getLocale()) === 'es' ? 'Provincia de Puerto Plata' : 'Puerto Plata Province' }
}

export default async function Province() {
  const locale = await getLocale()
  const es = locale === 'es'
  return <div className="mx-auto max-w-5xl py-8">
    <Link className="text-sm font-semibold text-emerald-800" href={localizePath(locale,'/')}>← Isla DR</Link>
    <p className="mt-10 text-xs font-bold uppercase tracking-widest text-emerald-700">{es ? 'República Dominicana · Provincia' : 'Dominican Republic · Province'}</p>
    <h1 className="mt-3 font-serif text-5xl text-emerald-950 sm:text-7xl">Puerto Plata</h1>
    <p className="mt-4 text-slate-600">{es ? 'El directorio de Villa Isabela ya está disponible. Los demás destinos están en preparación.' : 'Explore Villa Isabela now. The other destinations are in preparation.'}</p>
    <ul id="places" className="mt-8 grid scroll-mt-28 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {destinations.map(d => <li key={d.name}>
        {d.href ? <Link className="block rounded-2xl bg-emerald-900 p-6 text-white hover:bg-emerald-800" href={localizePath(locale,d.href)}>
          <strong className="text-xl">{d.name}</strong><span className="mt-2 block text-sm">{es ? 'Abrir directorio' : 'Open directory'} →</span>
        </Link> : <div className="rounded-2xl border border-slate-200 p-6">
          <strong className="text-xl text-slate-700">{d.name}</strong>
          <span className="mt-2 block text-sm text-slate-600">{d.district ? (es ? 'Distrito municipal' : 'Municipal district') : (es ? 'Municipio' : 'Municipality')} · {es ? 'En preparación' : 'Planned'}</span>
        </div>}
      </li>)}
    </ul>
  </div>
}
