import { localizePath } from '@/lib/locale'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getCategoryAndLocations } from '@/lib/data'
import { BusinessCard } from '@/components/business-card'
import { SITE } from '@/lib/site.config'
import { getLocale, pick } from '@/lib/server-locale'

export const dynamic = 'force-dynamic'

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const locale = await getLocale()
  const { category, locations, businesses } = await getCategoryAndLocations(slug)
  if (!category) notFound()
  const catName = pick({ en: category.name_en, es: category.name_es }, locale, category.name)
  const catDesc = pick({ en: category.desc_en, es: category.desc_es }, locale, category.description)

  return (
    <div className="space-y-6">
      <div>
        <Link href={localizePath(locale, '/search')} className="text-sm font-medium text-emerald-700 hover:underline">{locale === 'es' ? '← Volver a buscar' : '← Back to search'}</Link>
        <h1 className="mt-1 text-3xl font-bold text-slate-900">{catName} · {SITE.city}</h1>
        <p className="mt-1 text-slate-500">{catDesc}</p>
      </div>

      {locations.length > 0 && (
        <div className="flex flex-wrap gap-2 text-sm">
          <span className="font-semibold text-slate-700">{locale === 'es' ? '¿Dónde?' : 'Where?'}</span>
          <Link href={localizePath(locale, `/category/${slug}`)} className="rounded-full bg-emerald-600 px-3 py-1 text-xs font-semibold text-white">{locale === 'es' ? 'Todas las zonas' : 'All areas'}</Link>
          {locations.map((l: { id: string; name: string }) => (
            <Link key={l.id} href={localizePath(locale, `/search?loc=${l.id}`)} className="rounded-full border border-slate-300 px-3 py-1 text-xs font-medium text-slate-700 hover:border-emerald-500 hover:text-emerald-700">
              {l.name}
            </Link>
          ))}
        </div>
      )}

      {businesses.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 p-10 text-center">
          <p className="text-slate-600">{locale === 'es' ? 'Aún no hay negocios en esta categoría.' : 'No businesses listed yet.'}</p>
          <Link href={localizePath(locale, '/add-business')} className="mt-3 inline-block text-sm font-semibold text-emerald-700 hover:underline">
            {locale === 'es' ? 'Agrega tu negocio →' : 'Be the first to list →'}
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {businesses.map((b: import('@/lib/database.types').Business) => (
            <BusinessCard key={b.id} b={b} locale={locale} />
          ))}
        </div>
      )}
    </div>
  )
}
