import { DirectoryActivity } from '@/components/directory-activity'
import { localizePath } from '@/lib/locale'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { BadgeCheck, MapPin, Phone, Mail, Globe, Tag, CalendarDays, FileText, Navigation, Clock, Star } from 'lucide-react'
import { isFeatured } from '@/lib/featured'
import { getBusinessBySlug } from '@/lib/data'
import { EnquiryForm } from '@/components/enquiry-form'
import { SingleMap } from '@/components/single-map-dynamic'
import { DAYS } from '@/lib/hours'
import { getLocale, pick } from '@/lib/server-locale'

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const locale = await getLocale()
  const data = await getBusinessBySlug(slug)
  if (!data) return { title: 'Business not found' }
  const desc = pick(
    { en: data.business.description_en, es: data.business.description_es },
    locale,
    data.business.description,
  )
  const base = 'https://isladr.com'
  const path = '/business/' + encodeURIComponent(slug)
  return { title: data.business.name, description: desc, alternates: {
    canonical: base + localizePath(locale,path), languages: {en:base+path,es:base+'/es'+path}
  } }
}

async function getData({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  return getBusinessBySlug(slug)
}

export default async function BusinessPage({ params }: { params: Promise<{ slug: string }> }) {
  const data = await getData({ params })
  if (!data) notFound()
  const locale = await getLocale()
  const { business: b, category, location, offers, posts, events } = data

  const desc = pick({ en: b.description_en, es: b.description_es }, locale, b.description)
  const addr = pick({ en: b.address_en, es: b.address_es }, locale, b.address)
  const catName = pick({ en: category?.name_en, es: category?.name_es }, locale, category?.name || 'Business')

  const services: string[] = Array.isArray(b.services)
    ? b.services.filter((s: unknown): s is string => Boolean(s))
    : []

  const hoursObj =
    b.hours && typeof b.hours === 'object' && !Array.isArray(b.hours)
      ? (b.hours as Record<string, { open?: string; close?: string; closed?: boolean }>)
      : {}
  const hourRows = DAYS.filter((d) => hoursObj[d.key]).map((d) => ({
    label: locale === 'es' ? d.es : d.en,
    row: hoursObj[d.key],
  }))

  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-slate-900">
        {b.image_hero ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={b.image_hero} alt={b.name} className="h-64 w-full object-cover opacity-70" />
        ) : (
          <div className="relative flex h-64 w-full items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-900">
            <div
              className="absolute inset-0 opacity-[0.08]"
              style={{
                backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
                backgroundSize: '24px 24px',
              }}
            />
            <span className="flex h-24 w-24 items-center justify-center rounded-3xl bg-white/10 text-5xl font-bold text-white backdrop-blur-sm">
              {b.name.charAt(0).toUpperCase()}
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
        <div className="absolute bottom-0 w-full p-6">
          <div className="flex items-center gap-2">
            <Link
              href={localizePath(locale, `/category/${category?.id || ''}`)}
              className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur hover:bg-white/25"
            >
              {catName}
            </Link>
            {location && (
              <span className="flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-xs text-white backdrop-blur">
                <MapPin size={12} /> {location.name}
              </span>
            )}
          </div>
          <h1 className="mt-2 flex items-center gap-2 text-3xl font-bold text-white">
            {b.name}
            {b.claimed && (
              <span className="flex items-center gap-1 rounded-full bg-emerald-500 px-2 py-0.5 text-xs font-semibold text-white">
                <BadgeCheck size={13} /> {locale === 'es' ? 'Perfil reclamado' : 'Claimed'}
              </span>
            )}
            {isFeatured(b) && (
              <span className="flex items-center gap-1 rounded-full bg-amber-400 px-2 py-0.5 text-xs font-semibold text-amber-950">
                <Star size={13} /> Featured
              </span>
            )}
          </h1>
          {b.price_min && <p className="mt-1 text-sm text-emerald-200">{b.price_min}</p>}
        </div>
      </section>

      <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
        {/* Main column */}
        <div className="space-y-6">
          {/* Quick answers / about */}
          <InfoCard title={locale === 'es' ? 'Información' : 'About'}>
            <p className="text-slate-700">{desc}</p>
            {services.length > 0 && (
              <div className="mt-4">
                <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">{locale === 'es' ? 'Servicios' : 'Services'}</h4>
                <div className="flex flex-wrap gap-2">
                  {services.map((s) => (
                    <span key={s} className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </InfoCard>

          {/* Gallery — owner-uploaded photos */}
          {Array.isArray(b.image_gallery) && b.image_gallery.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-slate-900">{locale === 'es' ? 'Fotos' : 'Photos'}</h2>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {b.image_gallery.slice(0, 6).map((url: string) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={url}
                    src={url}
                    alt={b.name}
                    className="h-36 w-full rounded-xl border border-slate-200 object-cover"
                  />
                ))}
              </div>
            </section>
          )}

          {/* Offers */}
          {offers.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-slate-900">{locale === 'es' ? 'Ofertas vigentes' : 'Current offers'}</h2>
              <p className="text-sm text-slate-500">{offers.length} offer{offers.length > 1 ? 's' : ''} available</p>
              <div className="mt-4 space-y-3">
                {offers.map((o) => (
                  <div key={o.id} className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 font-semibold text-slate-900">
                        <Tag size={15} className="text-amber-600" /> {o.title}
                      </div>
                      {o.price && <span className="rounded-full bg-amber-600 px-2 py-0.5 text-xs font-bold text-white">{o.price}</span>}
                    </div>
                    {o.description && <p className="mt-2 text-sm text-slate-700">{o.description}</p>}
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                      {o.code && <span>Code <code className="rounded bg-amber-100 px-1.5 py-0.5 font-semibold text-amber-800">{o.code}</code></span>}
                      {o.valid_until && <span>Valid until {o.valid_until}</span>}
                      {o.terms && <span className="italic">· {o.terms}</span>}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Events */}
          {events.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-slate-900">{locale === 'es' ? 'Eventos' : 'Events'}</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {events.map((ev) => (
                  <Link key={ev.id} href={localizePath(locale, `/events/${ev.id}`)} className="flex gap-3 rounded-xl border border-slate-200 p-3 hover:border-emerald-500">
                    {ev.cover && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={ev.cover} alt={ev.title} className="h-16 w-24 rounded-lg object-cover" />
                    )}
                    <div>
                      <div className="flex items-center gap-1 text-xs text-slate-500"><CalendarDays size={12} /> {new Date(ev.starts_at).toLocaleDateString(locale === "es" ? "es-DO" : "en-US")}</div>
                      <div className="text-sm font-semibold text-slate-900">{ev.title}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Posts */}
          {posts.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-slate-900">{locale === 'es' ? 'Artículos' : 'Posts'}</h2>
              <div className="mt-4 space-y-3">
                {posts.map((p) => (
                  <Link key={p.id} href={localizePath(locale, `/blog/${p.id}`)} className="flex gap-3 rounded-xl border border-slate-200 p-3 hover:border-emerald-500">
                    {p.cover && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.cover} alt={p.title} className="h-16 w-24 rounded-lg object-cover" />
                    )}
                    <div>
                      <div className="flex items-center gap-1 text-xs text-slate-500"><FileText size={12} /> {new Date(p.published_at).toLocaleDateString()}</div>
                      <div className="text-sm font-semibold text-slate-900">{p.title}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
          {/* Location map */}
          <section>
            <h2 className="text-xl font-bold text-slate-900">Find {b.name}</h2>
            <p className="text-sm text-slate-500">{addr || (locale === 'es' ? 'Ubicación en el mapa' : 'Location on the map')}</p>
            {typeof b.latitude === 'number' && typeof b.longitude === 'number' ? (
              <>
                <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
                  <SingleMap lat={b.latitude} lng={b.longitude} name={b.name} />
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${b.latitude},${b.longitude}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
                  >
                    <Navigation size={15} /> {locale === 'es' ? 'Cómo llegar' : 'Get directions'}
                  </a>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${b.latitude},${b.longitude}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-emerald-500 hover:text-emerald-700"
                  >
                    <MapPin size={15} /> {locale === 'es' ? 'Abrir en Google Maps' : 'Open in Google Maps'}
                  </a>
                </div>
              </>
            ) : (
              <p className="mt-3 text-sm text-slate-500">
                {locale === 'es'
                  ? 'La ubicación aún no está fijada en el mapa. Esta ficha se actualizará al reclamarse.'
                  : 'This listing is not pinned on the map yet. It updates when the owner claims the profile.'}
              </p>
            )}
          </section>
        </div>

        {/* Side column */}
        <div className="space-y-6">
          <InfoCard title={locale === 'es' ? 'Contacto' : 'Contact'}>
            <ul className="space-y-2 text-sm text-slate-700">
              {b.phone && (
                <li className="flex items-center gap-2">
                  <Phone size={15} className="text-slate-400" />
                  <a href={`tel:${b.phone}`} className="hover:text-emerald-700">{b.phone}</a>
                </li>
              )}
              {b.email && (
                <li className="flex items-center gap-2">
                  <Mail size={15} className="text-slate-400" />
                  <a href={`mailto:${b.email}`} className="hover:text-emerald-700">{b.email}</a>
                </li>
              )}
              {b.whatsapp && (
                <li>
                  <a
                    href={`https://wa.me/${b.whatsapp.replace(/[^\d]/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700"
                  >
                    {locale === 'es' ? 'Escribir por WhatsApp' : 'Message on WhatsApp'}
                  </a>
                </li>
              )}
              {b.website && (
                <li className="flex items-center gap-2">
                  <Globe size={15} className="text-slate-400" />
                  <a href={`https://${b.website.replace(/^https?:\/\//, '')}`} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-700">{b.website}</a>
                </li>
              )}
              {b.address ? (
                <li className="flex items-start gap-2">
                  <MapPin size={15} className="mt-0.5 text-slate-400" />
                  <span>{addr}</span>
                </li>
              ) : (
                <li className="flex items-start gap-2">
                  <MapPin size={15} className="mt-0.5 text-slate-400" />
                  <span className="text-slate-400">{locale === 'es' ? 'Aún no publicado' : 'Address not listed yet'}</span>
                </li>
              )}
            </ul>
            {hourRows.length > 0 && (
              <div className="mt-3 border-t border-slate-100 pt-3">
                <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <Clock size={13} /> {locale === 'es' ? 'Horario' : 'Opening hours'}
                </div>
                <div className="space-y-0.5">
                  {hourRows.map(({ label, row }) => (
                    <div key={label} className="flex justify-between text-xs text-slate-600">
                      <span>{label}</span>
                      <span className={row.closed ? 'text-rose-600' : 'font-medium text-slate-800'}>
                        {row.closed
                          ? locale === 'es' ? 'Cerrado' : 'Closed'
                          : `${row.open || '—'}–${row.close || '—'}`}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </InfoCard>
          <section className="rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-5 text-center">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {locale === 'es' ? 'Publicidad' : 'Advertisement'}
            </div>
            <p className="mt-2 text-sm font-semibold text-slate-700">
              {locale === 'es' ? 'Tu anuncio aquí' : 'Your ad here'}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {locale === 'es'
                ? 'Llega a clientes locales que buscan negocios en Villa Isabela.'
                : 'Reach local customers browsing Villa Isabela listings.'}
            </p>
            <Link
              href={localizePath(locale, '/pricing')}
              className="mt-3 inline-block text-xs font-semibold text-emerald-700 hover:underline"
            >
              {locale === 'es' ? 'Anunciar en este espacio →' : 'Advertise in this spot →'}
            </Link>
          </section>

          <DirectoryActivity slug={b.slug} lang={locale} />
          <InfoCard title={locale === 'es' ? 'Enviar consulta' : 'Send an enquiry'}>
            <p className="mb-3 text-sm text-slate-600">{locale === 'es' ? 'Para cotizaciones, contacta directamente a' : 'For quotes, contact'} {b.name}.</p>
            <EnquiryForm businessId={b.id} businessName={b.name} />
          </InfoCard>

          {!b.claimed && (
            <section className="rounded-xl border border-emerald-200 bg-emerald-50 p-5">
              <h2 className="text-lg font-bold text-slate-900">{locale === 'es' ? '¿Es tu negocio?' : 'Is this your business?'}</h2>
              <p className="mt-1 text-sm text-slate-600">
                {locale === 'es' ? 'Reclámalo gratis para actualizar tu teléfono, horario, WhatsApp y ubicación.' : 'Claim it for free to control your real information — phone, hours, WhatsApp and location.'}
              </p>
              <Link
                href={localizePath(locale, `/claim?listing=${b.slug}`)}
                className="mt-4 inline-block rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                {locale === 'es' ? 'Reclamar este negocio' : 'Claim this business'}
              </Link>
            </section>
          )}
        </div>
      </div>
    </div>
  )
}

function InfoCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5">
      <h2 className="mb-3 text-lg font-bold text-slate-900">{title}</h2>
      {children}
    </section>
  )
}
