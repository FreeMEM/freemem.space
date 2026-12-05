// Genera app/icon.png (favicon, 64 px) y app/apple-icon.png (180 px) desde el ojo de lib/ojo.js:
// un cuadrado centrado en el iris, con las esquinas redondeadas.
// Uso: node scripts/icono.mjs  (el PNG necesita rsvg-convert)
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { execFileSync } from 'node:child_process'

const { OJO, TIRAS } = await import('../lib/ojo.js')

const lado = OJO.alto
const x0 = 9
const rects = TIRAS.map(([x, y, largo, c]) => `<rect x="${x}" y="${y}" width="${largo}" height="1" fill="${c}"/>`).join('')
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x0} 0 ${lado} ${lado}" shape-rendering="crispEdges"><clipPath id="c"><rect x="${x0}" width="${lado}" height="${lado}" rx="6"/></clipPath><g clip-path="url(#c)">${rects}</g></svg>\n`

// El SVG solo sirve de paso: con tantos colores pesa más que el PNG
const dir = mkdtempSync(join(tmpdir(), 'icono-'))
const fuente = join(dir, 'icono.svg')
writeFileSync(fuente, svg)
const destino = new URL('../app/', import.meta.url).pathname
for (const [nombre, px] of [['icon.png', 64], ['apple-icon.png', 180]]) {
  execFileSync('rsvg-convert', ['-w', String(px), '-h', String(px), '-o', destino + nombre, fuente])
}
rmSync(dir, { recursive: true })
console.log('icon.png y apple-icon.png')
