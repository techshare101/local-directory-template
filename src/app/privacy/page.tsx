import { getLocale } from '@/lib/server-locale'
import { SITE } from '@/lib/site.config'

const contactHost = SITE.domain.replace(/^https?:\/\//, '') || 'example.com'

export default async function PrivacyPage() {
  if ((await getLocale()) === 'es') return <article className="mx-auto max-w-2xl space-y-5">
    <h1 className="text-3xl font-semibold">Política de privacidad</h1>
    <p>Isla DR guarda la información que envías para revisar fichas, gestionar solicitudes y responder consultas. Al enviar una solicitud te pedimos autorización. No vendemos tus datos personales.</p>
    <p>Contamos por día e idioma las visitas al directorio y a las fichas, las solicitudes de códigos QR y los clics de contacto. Estos contadores no guardan nombres, teléfonos ni identificadores de visitantes.</p>
    <p>Contacto: privacy@isladr.com</p>
  </article>
  return (
    <div className="prose prose-slate mx-auto max-w-2xl">
      <h1>Privacy Policy</h1>
      <p>{SITE.name} ("we") respects your privacy. This policy explains what we collect and why.</p>
      <h2>What we collect</h2>
      <p>
        When you submit a business listing or send an enquiry, we collect the details you provide (business
        name, contact information, message content) and store them to respond to your request and operate the
        directory.
      </p>
      <h2>How we use it</h2>
      <p>We use submitted information solely to run the directory: display listings, route enquiries, and support our operators. We do not sell personal data.</p>
      <p>We count directory and listing views, QR requests and contact clicks by day and language. These counters do not store names, phone numbers or visitor identifiers.</p>
      <h2>Consent</h2>
      <p>Enquiries and listings require your explicit consent, captured at the point of submission.</p>
      <h2>Contact</h2>
      <p>Questions? Contact us at <a href={`mailto:privacy@${contactHost}`}>privacy@{contactHost}</a>.</p>
    </div>
  )
}
