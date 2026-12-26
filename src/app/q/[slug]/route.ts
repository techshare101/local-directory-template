import { after } from 'next/server'
import { countActivity } from '@/lib/activity'
import { SITE } from '@/lib/site.config'

export async function GET(req: Request,{ params }: { params: Promise<{ slug:string }> }) {
  const { slug } = await params
  if (!/^[a-z0-9-]{1,180}$/.test(slug)) return new Response(null,{status:404})
  const flyer = slug === 'villa-guide'
  const lang = new URL(req.url).searchParams.get('lang') === 'en' ? 'en' : 'es'
  const path = flyer ? '/puerto-plata/villa-isabela' : '/business/' + slug
  const target = SITE.domain + (lang === 'es' ? '/es' : '') + path
  after(() => countActivity(flyer ? '@villa' : slug,flyer ? 'flyer' : 'qr',lang))
  return new Response(null,{status:302, headers:{Location:target,'Cache-Control':'no-store','X-Robots-Tag':'noindex'}})
}
