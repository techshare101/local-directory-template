import { countActivity } from '@/lib/activity'

export async function POST(req: Request) {
  if (!['https://isladr.com',new URL(req.url).origin].includes(req.headers.get('origin') || '')) return new Response(null,{status:403})
  const input = await req.json().catch(() => null)
  if (!input || !['en','es'].includes(input.lang) ||
    !(['directory','dr_call_click','us_call_click','wa_click','feature_inquiry'].includes(input.event) && input.slug === '@villa' ||
      ['profile','phone','whatsapp','directions','website'].includes(input.event) &&
      typeof input.slug === 'string' && /^[a-z0-9-]{1,180}$/.test(input.slug))) {
    return new Response(null,{status:400})
  }
  await countActivity(input.slug,input.event,input.lang)
  return new Response(null,{status:204})
}
