'use client'
import { useEffect } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { SITE } from '@/lib/site.config'

export function DirectoryActivity({slug,lang}:{slug:string;lang:string}) {
  useEffect(() => {
    function record(event:string) {
      if (navigator.doNotTrack === '1') return
      void fetch('/api/activity',{method:'POST',keepalive:true,headers:{'Content-Type':'application/json'},
        body:JSON.stringify({slug,event,lang})}).catch(()=>{})
    }
    record(slug === '@villa' ? 'directory' : 'profile')
    function click(e:MouseEvent) {
      if (!(e.target instanceof Element)) return
      const link = e.target.closest<HTMLAnchorElement>('main a[href]')
      if (!link || slug === '@villa' || link.href === 'tel:' + SITE.directoryPhone) return
      if (link.protocol === 'tel:') record('phone')
      else if (link.hostname === 'wa.me') record('whatsapp')
      else if (link.hostname === 'www.google.com' && link.pathname.startsWith('/maps')) record('directions')
      else if (link.protocol === 'https:' && link.origin !== location.origin) record('website')
    }
    document.addEventListener('click',click)
    return () => document.removeEventListener('click',click)
  },[slug,lang])
  if (slug === '@villa') return null
  const es = lang === 'es'
  const url = SITE.domain + '/q/' + slug + (es ? '' : '?lang=en')
  const id = 'qr-' + slug
  function download() {
    const svg = document.getElementById(id)
    if (!svg) return
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)],{type:'image/svg+xml'}))
    link.download = slug + '-' + lang + '.svg'
    link.click()
    setTimeout(()=>URL.revokeObjectURL(link.href),10000)
  }
  return <section className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-center">
    <h2 className="font-semibold text-emerald-950">{es ? 'Comparte esta ficha' : 'Share this listing'}</h2>
    <QRCodeSVG id={id} className="mx-auto my-3 rounded-lg" value={url} size={200} marginSize={4} level="M" title={es ? 'Código QR del negocio' : 'Business QR code'} />
    <button type="button" onClick={download} className="rounded-full bg-emerald-900 px-5 py-3 text-sm font-semibold text-white">{es ? 'Descargar QR' : 'Download QR'} · SVG</button>
  </section>
}
