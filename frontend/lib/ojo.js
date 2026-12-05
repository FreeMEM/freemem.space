/**
 * El ojo de FreeMEM en píxeles, al estilo de los sprites que pinta una terminal
 * junto al fastfetch. Se calcula una vez: un almendrado con contorno, un iris de
 * anillos de colores, la pupila con su brillo y unas pestañas.
 *
 * Devuelve { ancho, alto, pixeles: [{ x, y, c }] } para pintarlo como SVG.
 */

const ANCHO = 40
const ALTO = 24
const CX = 20
const CY = 13
const MEDIA_ALTURA = 8.2

const C = {
  contorno: '#1c1c1c',
  blanco: '#f4f1f6',
  sombra: '#c7c0d4',
  pupila: '#0b0b0b',
  brillo: '#ffffff',
}

// Del centro hacia fuera: violeta, azul, verde, amarillo, naranja y magenta
const ANILLOS = [
  [2.4, C.pupila],
  [3.4, '#8a5cff'],
  [4.4, '#7fd4ff'],
  [5.3, '#9bff7f'],
  [6.1, '#ffe372'],
  [6.9, '#ff7a3d'],
  [7.6, '#e040c8'],
]

const PESTANAS = ['#e040c8', '#ff7a3d', '#ffe372', '#9bff7f', '#7fd4ff', '#8a5cff', '#e040c8']

function dentro(x, y) {
  const t = (x + 0.5) / ANCHO
  if (t <= 0 || t >= 1) return false
  const h = MEDIA_ALTURA * Math.pow(Math.sin(Math.PI * t), 0.75)
  return Math.abs(y + 0.5 - CY) < h
}

function calcular() {
  const mapa = new Map()
  const poner = (x, y, c) => {
    if (x >= 0 && y >= 0 && x < ANCHO && y < ALTO) mapa.set(`${x},${y}`, { x, y, c })
  }

  for (let y = 0; y < ALTO; y++) {
    for (let x = 0; x < ANCHO; x++) {
      if (!dentro(x, y)) continue
      const borde = !dentro(x - 1, y) || !dentro(x + 1, y) || !dentro(x, y - 1) || !dentro(x, y + 1)
      if (borde) {
        poner(x, y, C.contorno)
        continue
      }
      const d = Math.hypot(x + 0.5 - CX, y + 0.5 - CY)
      const anillo = ANILLOS.find(([r]) => d < r)
      if (anillo) {
        poner(x, y, anillo[1])
      } else {
        // El blanco se sombrea bajo el párpado de arriba y hacia las esquinas
        const sombra = !dentro(x, y - 2) || Math.abs(x + 0.5 - CX) > ANCHO * 0.36
        poner(x, y, sombra ? C.sombra : C.blanco)
      }
    }
  }

  // El brillo de la pupila, arriba a la izquierda
  for (const [dx, dy] of [[-2, -3], [-1, -3], [-2, -2], [-1, -2], [1, 1]]) poner(CX + dx, CY + dy, C.brillo)

  // Pestañas: trazos inclinados que salen del párpado de arriba, en abanico
  const columnas = [7, 11, 15, 20, 25, 29, 33]
  columnas.forEach((x, i) => {
    let y = 0
    while (y < ALTO && !dentro(x, y)) y++
    const inclinacion = Math.sign(x - CX)
    const largo = 3 + (i % 2)
    for (let k = 1; k <= largo; k++) {
      const px = x + Math.round((inclinacion * k) / 2)
      poner(px, y - k, PESTANAS[i])
    }
  })

  return { ancho: ANCHO, alto: ALTO, pixeles: [...mapa.values()] }
}

export const OJO = calcular()
