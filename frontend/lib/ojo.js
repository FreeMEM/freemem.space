/**
 * El ojo de FreeMEM en píxeles, al estilo de los sprites que pinta una terminal
 * junto al fastfetch. Sale del logo de Gestión Experta (el ojo afilado), pasado a
 * una rejilla de 46 × 25 y coloreado en oscuro: el cuerpo casi negro con el borde de
 * neón (violeta a rojo), el blanco del ojo claro, el iris de fuego y la pupila
 * rasgada.
 *
 * Devuelve { ancho, alto, pixeles: [{ x, y, c }] } para pintarlo como SVG.
 */

// "#" párpado, "o" iris, "@" pupila, "." vacío
const MAPA = [
  '.....................###......................',
  '..................########....................',
  '...............#############..................',
  '............##################................',
  '..........######################..............',
  '.......############################...........',
  '....#################################.........',
  '.....................##################.......',
  '.....................######ooo###########.....',
  '....................######o@@@o############...',
  '...................#######@@@@@#####..######..',
  '...................###o###@@@@@######........#',
  '...................###o###o@@@o######.......##',
  '......#............###oo#########o###......##.',
  '......###..........###ooo#######oo###.....###.',
  '.......###.........###oooo#####ooo###....###..',
  '........####.......####oooooooooo###...#####..',
  '.........#####......###oooooooooo###..#####...',
  '..........######....####ooooooo###########....',
  '...........#######...######oo############.....',
  '...........#############################......',
  '............###########################.......',
  '.............########################.........',
  '..............#####################...........',
  '................#################.............',
  '...................##########.................',
]

// Neón del borde del párpado, de izquierda a derecha
const NEON = ['#6a2cff', '#b03cff', '#ff3fa4', '#ff2a4a', '#ff6a2a']
// El cuerpo, casi negro con un tinte que va del violeta al granate
const CUERPO = ['#1b0f2a', '#2a0b1c']
// Iris de fuego: claro arriba, rojo abajo
const FUEGO = ['#fff3a0', '#ffd23f', '#ff8a2a', '#ff3b2a', '#c4142e']
const PUPILA = '#050505'
// El iris, del centro al borde, y el aro oscuro que lo cierra
const IRIS = ['#ff6a2a', '#e0203a', '#8a0e34', '#4a0726']
const ARO = '#16040e'
const IRIS_CENTRO = [28.5, 11.5]
const IRIS_RADIO = 8.3
// El blanco del ojo, con sombra bajo el párpado
const BLANCO = { luz: '#ece7f2', sombra: '#a89fbb' }
const NUCLEO = ['#fff7d6', '#ffcf3f']

const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const aHex = rgb => '#' + rgb.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('')
const mezcla = (a, b, t) => aHex(hex(a).map((v, i) => v + (hex(b)[i] - v) * t))

function degradado(paradas, t) {
  const p = Math.min(paradas.length - 1.0001, Math.max(0, t * (paradas.length - 1)))
  const i = Math.floor(p)
  return mezcla(paradas[i], paradas[i + 1], p - i)
}

function calcular() {
  const alto = MAPA.length
  const ancho = MAPA[0].length
  const en = (x, y) => (MAPA[y] && MAPA[y][x]) || '.'
  const vecinos = (x, y) => [en(x - 1, y), en(x + 1, y), en(x, y - 1), en(x, y + 1)]
  const vecinos2 = (x, y) => [en(x - 2, y), en(x + 2, y), en(x, y - 2), en(x, y + 2), en(x - 1, y - 1), en(x + 1, y + 1), en(x - 1, y + 1), en(x + 1, y - 1)]

  // Dónde están el iris y la pupila, para los degradados
  const de = k => MAPA.flatMap((f, y) => [...f].map((c, x) => (c === k ? [x, y] : null)).filter(Boolean))
  const iris = de('o')
  const pupila = de('@')
  const yIris = [Math.min(...iris.map(p => p[1])), Math.max(...iris.map(p => p[1]))]
  const xPupila = [Math.min(...pupila.map(p => p[0])), Math.max(...pupila.map(p => p[0]))]
  const centroPupila = Math.round((xPupila[0] + xPupila[1]) / 2)

  // El blanco del ojo: huecos con párpado encima y debajo en la misma columna
  const hayArriba = (x, y) => MAPA.slice(0, y).some(f => f[x] === '#')
  const hayAbajo = (x, y) => MAPA.slice(y + 1).some(f => f[x] === '#')
  const blanco = (x, y) => y >= 0 && y < alto && en(x, y) === '.' && hayArriba(x, y) && hayAbajo(x, y)

  const pixeles = []
  for (let y = 0; y < alto; y++) {
    for (let x = 0; x < ancho; x++) {
      const k = en(x, y)
      if (k === '.') {
        if (blanco(x, y)) pixeles.push({ x, y, c: en(x, y - 1) === '#' ? BLANCO.sombra : BLANCO.luz })
        continue
      }
      const t = x / (ancho - 1)
      let c
      const dIris = Math.hypot(x + 0.5 - IRIS_CENTRO[0], y + 0.5 - IRIS_CENTRO[1])
      if (k === '#' && y >= 8 && dIris < IRIS_RADIO) {
        c = dIris > IRIS_RADIO - 1.2 ? ARO : degradado(IRIS, dIris / IRIS_RADIO)
      } else if (k === '#') {
        const neon = degradado(NEON, t)
        // Hacia fuera, borde de neón; hacia el blanco del ojo, aro oscuro
        const fuera = (vx, vy) => en(vx, vy) === '.' && !blanco(vx, vy)
        if ([[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]].some(([vx, vy]) => blanco(vx, vy)) && !vecinos(x, y).some((v, i) => v === '.' && fuera(...[[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]][i]))) c = ARO
        else if (vecinos(x, y).includes('.')) c = neon
        else if (vecinos2(x, y).includes('.')) c = mezcla(degradado(CUERPO, t), neon, 0.3)
        else c = degradado(CUERPO, t)
      } else if (k === 'o') {
        c = degradado(FUEGO, (y - yIris[0]) / Math.max(1, yIris[1] - yIris[0]))
      } else {
        // Pupila rasgada en vertical sobre un núcleo encendido
        c = x === centroPupila ? PUPILA : degradado(NUCLEO, Math.abs(x - centroPupila) / 3)
      }
      pixeles.push({ x, y, c })
    }
  }

  return { ancho, alto, pixeles }
}

export const OJO = calcular()
