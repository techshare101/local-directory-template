import { localizePath } from '@/lib/locale'
import { getLocale } from '@/lib/server-locale'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { TABLES } from '@/lib/tables'
import { SITE } from '@/lib/site.config'

export const dynamic = 'force-dynamic'

export default async function EventsPage() {
  const locale = await getLocale()
  const supabase = await createClient()
  const { data: events } = await supabase
    .from(TABLES.events)
    .select(`*, ${TABLES.businesses}(name)`)
    .order('starts_at', { ascending: true })
  const list = (events ?? []) as unknown as (Record<string, unknown> & {
    id: string
    title: string
    starts_at: string
    description: string
    venue: string
    cover: string
    businesses: { name: string } | null
  })[]
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">{locale === 'es' ? 'Próximos eventos' : 'Upcoming events'}</h1>
        <p className="mt-1 text-slate-500">{locale === 'es' ? 'Agenda de' : 'What’s happening in'} {SITE.city}.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((ev) => (
          <Link key={ev.id} href={localizePath(locale, `/events/${ev.id}`)} className="overflow-hidden rounded-xl border border-slate-200 bg-white hover:border-emerald-500">
            {ev.cover && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={ev.cover} alt={ev.title} className="h-40 w-full object-cover" />
            )}
            <div className="p-4">
              <div className="text-xs font-semibold text-emerald-700">
                {new Date(ev.starts_at).toLocaleDateString(locale === "es" ? "es-DO" : "en-US", { weekday: 'short', month: 'short', day: 'numeric' })}
              </div>
              <h2 className="mt-1 font-semibold text-slate-900">{ev.title}</h2>
              <p className="mt-1 line-clamp-2 text-sm text-slate-500">{ev.description}</p>
              <div className="mt-2 text-xs text-slate-500">{ev.venue || (ev as any).businesses?.name || ''}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
