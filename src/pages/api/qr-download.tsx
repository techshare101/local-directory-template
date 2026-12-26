import type { NextApiRequest, NextApiResponse } from 'next'
import { renderToStaticMarkup } from 'react-dom/server'
import { QRCodeSVG } from 'qrcode.react'
import { SITE } from '@/lib/site.config'

export default function download(req:NextApiRequest,res:NextApiResponse) {
  const { slug, lang } = req.query
  if (typeof slug !== 'string' || !/^[a-z0-9-]{1,180}$/.test(slug) || (lang !== 'es' && lang !== 'en')) {
    return res.status(400).end()
  }
  const url = SITE.domain + '/q/' + slug + (lang === 'en' ? '?lang=en' : '')
  const svg = renderToStaticMarkup(<QRCodeSVG value={url} size={600} marginSize={4} level="M" xmlns="http://www.w3.org/2000/svg" />)
  res.setHeader('Content-Type','image/svg+xml')
  res.setHeader('Content-Disposition','attachment; filename="'+slug+'-'+lang+'.svg"')
  res.setHeader('Cache-Control','public, max-age=3600')
  res.status(200).send(svg)
}
