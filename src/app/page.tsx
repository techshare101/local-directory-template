import Directory from '@/components/villa-directory'
import { getLocale } from '@/lib/server-locale'

export const dynamic = 'force-dynamic'

export async function generateMetadata() {
  const es = (await getLocale()) === 'es'
  return {
    title: { absolute: es ? 'Isla DR | Guía local de Puerto Plata' : 'Isla DR | Puerto Plata local guide' },
    description: es ? 'Explora Villa Isabela en la provincia de Puerto Plata. Busca negocios, restaurantes y servicios.' : 'Explore Villa Isabela in Puerto Plata Province. Find local businesses, restaurants and services.',
    alternates: { canonical: es ? 'https://isladr.com/es' : 'https://isladr.com/', languages: { es: 'https://isladr.com/es', en: 'https://isladr.com/' } }
  }
}
export default function Home() { return <Directory hub /> }
