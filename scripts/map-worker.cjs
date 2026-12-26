const fs = require('node:fs')
const dir = 'node_modules/maplibre-gl/dist/'
const worker = fs.readdirSync(dir).find(file => /^maplibre-gl-csp-worker(\.min)?\.js$/.test(file))
if (!worker) throw Error('MapLibre worker unavailable')
fs.copyFileSync(dir+worker,'public/isla-map-worker.js')
