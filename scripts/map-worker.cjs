const fs = require('node:fs')
const dir = 'node_modules/maplibre-gl/dist/'
const files = fs.readdirSync(dir)
console.log('MapLibre distribution',files.join(','))
const worker = files.find(file => /worker.*\.m?js$/.test(file) && !file.includes('dev'))
if (!worker) throw Error('MapLibre worker unavailable')
fs.mkdirSync('public/maplibre',{recursive:true})
for (const file of files.filter(f=>/\.m?js$/.test(f))) fs.copyFileSync(dir+file,'public/maplibre/'+file)
fs.writeFileSync('src/lib/map-worker.ts','export const workerPath = '+JSON.stringify('/maplibre/'+worker))
