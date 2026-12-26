import type { MetadataRoute } from 'next'
export default function robots(): MetadataRoute.Robots {
  return { rules:{userAgent:'*',allow:'/',disallow:['/api/','/admin','/owner/','/q/','/search?','/es/search?']},sitemap:'https://isladr.com/sitemap.xml' }
}
