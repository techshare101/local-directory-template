import { getLocale } from '@/lib/server-locale'
import { getClaimableListings } from '@/lib/data'
import { ClaimForm } from '@/components/claim-form'
import { SITE } from '@/lib/site.config'

export const dynamic = 'force-dynamic'

export default async function ClaimPage() {
  const es = (await getLocale()) === 'es'
  const listings = await getClaimableListings()
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">{es ? 'Reclama tu negocio' : 'Claim your business'}</h1>
        <p className="mt-2 text-slate-500">
          {es ? 'Verifica tu ficha gratis para actualizar el teléfono, el horario, WhatsApp y la ubicación de tu negocio.' : SITE.name + ' is free for local businesses. Verify your listing to manage contact details, hours and location.'}
        </p>
      </div>
      <ClaimForm listings={listings} />
    </div>
  )
}
