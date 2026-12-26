import { localizePath } from '@/lib/locale'
import { getLocale } from '@/lib/server-locale'
import Link from 'next/link'
import { MapPin } from 'lucide-react'
import { SITE } from '@/lib/site.config'
import { LanguageToggle } from '@/components/language-toggle'

export async function Header() {
  const locale = await getLocale()
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="flex h-16 w-full min-w-0 items-center justify-between gap-2 px-3 sm:h-20 sm:px-6 lg:px-10">
        <Link href={localizePath(locale, '/')} className="flex min-w-0 max-sm:max-w-[33%] shrink items-center gap-2 sm:gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm sm:h-11 sm:w-11">
            <MapPin size={20} strokeWidth={2} />
          </span>
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate text-base font-bold text-slate-900 sm:text-lg">{SITE.shortName}</span>
            <span className="hidden truncate text-xs text-slate-500 sm:block">{SITE.city}, {locale === 'es' ? 'República Dominicana' : SITE.country}</span>
          </span>
        </Link>
        <nav className="flex min-w-0 flex-1 items-center justify-end gap-1 overflow-x-auto text-sm font-medium text-slate-600 [scrollbar-width:none] sm:gap-2 sm:text-base [&::-webkit-scrollbar]:hidden">
          <Link href={localizePath(locale, '/categories')} className="hidden shrink-0 rounded-lg px-3 py-2 transition hover:bg-emerald-50 hover:text-emerald-700 md:inline">{locale === 'es' ? 'Categorías' : SITE.navCategories}</Link>
          <Link href={localizePath(locale, '/search')} className="shrink-0 rounded-lg px-2 py-2 transition hover:bg-emerald-50 hover:text-emerald-700 sm:px-3">{locale === 'es' ? 'Buscar' : SITE.navSearch}</Link>
          <Link href={localizePath(locale, '/map')} className="hidden shrink-0 rounded-lg px-2 py-2 transition hover:bg-emerald-50 hover:text-emerald-700 sm:inline sm:px-3">{locale === 'es' ? 'Mapa' : SITE.navMap}</Link>
          <Link href={localizePath(locale, '/blog')} className="hidden shrink-0 rounded-lg px-3 py-2 transition hover:bg-emerald-50 hover:text-emerald-700 lg:inline">{locale === 'es' ? 'Guía local' : SITE.navSpotlight}</Link>
          <Link href={localizePath(locale, '/events')} className="hidden shrink-0 rounded-lg px-3 py-2 transition hover:bg-emerald-50 hover:text-emerald-700 lg:inline">{locale === 'es' ? 'Eventos' : SITE.navEvents}</Link>
          <Link
            href={localizePath(locale, '/add-business')}
            className="ml-1 shrink-0 whitespace-nowrap rounded-xl bg-emerald-600 px-3 py-2 font-semibold text-white shadow-sm transition hover:bg-emerald-700 sm:px-4 sm:py-2.5"
          >
            <span className="sm:hidden">{locale === 'es' ? 'Agregar' : 'Add'}</span>
            <span className="hidden sm:inline">{locale === 'es' ? 'Agregar negocio' : SITE.ctaAddBusiness}</span>
          </Link>
        </nav>
        <LanguageToggle />
      </div>
    </header>
  )
}
