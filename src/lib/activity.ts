import 'server-only'
import { createAdminClient } from '@/lib/supabase/admin'

// The RPC only increments daily counters for public listings. Never store visitor identifiers.
export async function countActivity(slug: string, event: string, lang: string) {
  try {
    const { error } = await createAdminClient().rpc('isabela_count_activity', {
      p_slug: slug, p_event: event, p_lang: lang
    })
    if (error) console.warn('Directory counter unavailable', error.code)
  } catch { console.warn('Directory counter unavailable') }
}
