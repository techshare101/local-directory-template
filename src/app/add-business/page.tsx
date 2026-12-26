import { getLocale } from '@/lib/server-locale'
import { getCategories } from '@/lib/data'
import { getLocations } from '@/lib/locations'
import { AddBusinessForm } from '@/components/add-business-form'
import { SITE } from '@/lib/site.config'

export const dynamic = 'force-dynamic'

export default async function AddBusinessPage() {
  const es = (await getLocale()) === 'es'
  const [categories, locations] = await Promise.all([getCategories(), getLocations()])
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">{es ? 'Agrega tu negocio' : 'Add your business'}</h1>
        <p className="mt-1 text-slate-500">
          {es ? 'Publica tu ficha básica gratis en Villa Isabela. No necesitas tarjeta de crédito.' : SITE.addBusinessSubtitle}
        </p>
      </div>
      <AddBusinessForm categories={categories} locations={locations} />
    </div>
  )
}
