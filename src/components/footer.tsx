import { localizePath } from '@/lib/locale'
import { getLocale } from '@/lib/server-locale'
import { SITE } from '@/lib/site.config'
export async function Footer() {
  const locale = await getLocale()
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="flex w-full flex-col gap-4 px-4 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10">
        <p>© {new Date().getFullYear()} {SITE.name}. {locale === 'es' ? 'Apoyamos a los negocios de la costa norte.' : SITE.footerTagline}</p>
        <div className="flex flex-wrap items-center gap-4">
          <a href={`tel:${SITE.directoryPhone}`} className="rounded-full bg-teal-900 px-4 py-3 font-semibold text-white">
            {locale === 'es' ? 'Llamar al directorio' : 'Call the directory'} · {SITE.directoryPhoneLabel}
          </a>
          <a href={localizePath(locale, '/feature')} className="hover:text-slate-900">{locale === 'es' ? 'Destaca tu negocio' : 'Get featured'}</a>
          <a href={localizePath(locale, '/add-business')} className="hover:text-slate-900">{locale === 'es' ? 'Agregar negocio' : 'Add a business'}</a>
          <a href={localizePath(locale, '/privacy')} className="hover:text-slate-900">{locale === 'es' ? 'Privacidad' : 'Privacy'}</a>
          <a href={localizePath(locale, '/terms')} className="hover:text-slate-900">{locale === 'es' ? 'Términos' : 'Terms'}</a>
        </div>
      </div>
    </footer>
  )
}
