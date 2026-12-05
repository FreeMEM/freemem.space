// Genera app/icon.svg (favicon) y app/apple-icon.png desde el ojo de lib/ojo.js.
// Uso: node scripts/icono.mjs  (el PNG necesita rsvg-convert)
import { writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'

const { OJO } = await import('../lib/ojo.js')

const lado = OJO.ancho + 4
const dx = 2
const dy = Math.round((lado - OJO.alto) / 2)

// Une los píxeles seguidos del mismo color en una sola tira, para que pese poco
const filas = new Map()
for (const p of OJO.pixeles) {
  if (!filas.has(p.y)) filas.set(p.y, new Map())
  filas.get(p.y).set(p.x, p.c)
}
let rects = ''
for (const [y, fila] of filas) {
  const xs = [...fila.keys()].sort((a, b) => a - b)
  for (let i = 0; i < xs.length; ) {
    let j = i
    while (j + 1 < xs.length && xs[j + 1] === xs[j] + 1 && fila.get(xs[j + 1]) === fila.get(xs[i])) j++
    rects += `<rect x="${xs[i] + dx}" y="${y + dy}" width="${j - i + 1}" height="1" fill="${fila.get(xs[i])}"/>`
    i = j + 1
  }
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${lado} ${lado}" shape-rendering="crispEdges"><rect width="${lado}" height="${lado}" rx="8" fill="#0b0b0b"/>${rects}</svg>\n`
const destino = new URL('../app/', import.meta.url).pathname
writeFileSync(destino + 'icon.svg', svg)
execFileSync('rsvg-convert', ['-w', '180', '-h', '180', '-o', destino + 'apple-icon.png', destino + 'icon.svg'])
console.log(`icon.svg ${svg.length} bytes`)
