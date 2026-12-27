'use client'
import { useEffect } from 'react'
import { SITE } from '@/lib/site.config'

type Action = 'dr_call_click' | 'us_call_click' | 'wa_click' | 'feature_inquiry'
const container = process.env.NEXT_PUBLIC_ISLADR_GTM_ID
function enabled() {
  return location.hostname === 'isladr.com' && navigator.doNotTrack !== '1' &&
    !(navigator as Navigator & {globalPrivacyControl?:boolean}).globalPrivacyControl
}
function queue() {
  const w = window as Window & {dataLayer?:unknown[]}
  return w.dataLayer ??= []
}
export function trackDirectory(event:Action) {
  if (!enabled()) return
  const lang = document.documentElement.lang.startsWith('en') ? 'en' : 'es'
  void fetch('/api/activity',{method:'POST',keepalive:true,headers:{'Content-Type':'application/json'},
    body:JSON.stringify({slug:'@villa',event,lang})}).catch(()=>{})
  if (container) queue().push({event:'isla_'+event,language:lang})
}
export function ContactMetrics() {
  useEffect(()=>{
    if (!enabled()) return
    if (container && /^GTM-[A-Z0-9]+$/.test(container) && !document.getElementById('isla-gtm')) {
      queue().push({'gtm.start':Date.now(),event:'gtm.js'})
      const script = document.createElement('script')
      script.id='isla-gtm'
      script.async=true
      script.src='https://www.googletagmanager.com/gtm.js?id='+container
      document.head.appendChild(script)
    }
    function click(e:MouseEvent) {
      if (!(e.target instanceof Element)) return
      const a=e.target.closest<HTMLAnchorElement>('a[href]')
      if (!a) return
      if (a.href==='tel:'+SITE.directoryPhone) trackDirectory('dr_call_click')
      else if (a.href==='tel:'+SITE.usPhone) trackDirectory('us_call_click')
      else if (a.hostname==='wa.me' && a.pathname==='/'+SITE.directoryPhone.slice(1)) trackDirectory('wa_click')
    }
    document.addEventListener('click',click)
    return ()=>document.removeEventListener('click',click)
  },[])
  return null
}
