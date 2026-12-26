import type { MetadataRoute } from 'next'
import { getBusinesses } from '@/lib/data'
import { SITE } from '@/lib/site.config'
export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const rows = await getBusinesses()
  const paths = ['', '/puerto-plata','/puerto-plata/villa-isabela','/categories','/map','/events','/blog',
    ...rows.map(b => '/business/' + encodeURIComponent(b.slug))]
  return paths.flatMap(path => {
    const languages = {en:SITE.domain+(path || '/'), es:SITE.domain+'/es'+path}
    return Object.values(languages).map(url => ({url,alternates:{languages}}))
  })
}
