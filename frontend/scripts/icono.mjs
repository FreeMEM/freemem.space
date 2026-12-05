// Genera app/icon.svg (favicon) y app/apple-icon.png desde el ojo de lib/ojo.js.
// Uso: node scripts/icono.mjs  (el PNG necesita rsvg-convert)
import { writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'

const { ojoSvg } = await import('../lib/ojo.js')

const svg = ojoSvg({ fondo: '#0b0b0b' })
const destino = new URL('../app/', import.meta.url).pathname
writeFileSync(destino + 'icon.svg', svg)
execFileSync('rsvg-convert', ['-w', '180', '-h', '180', '-o', destino + 'apple-icon.png', destino + 'icon.svg'])
console.log(`icon.svg ${svg.length} bytes`)
