import { getLocale } from '@/lib/server-locale'
import Directory from '@/components/villa-directory'

export async function generateMetadata() {
  const es = (await getLocale()) === 'es'
  return { title: es ? 'Directorio de Villa Isabela' : 'Villa Isabela directory' }
}

export default function TownPage() { return <Directory /> }
