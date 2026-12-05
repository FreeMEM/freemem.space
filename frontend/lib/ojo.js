/**
 * El ojo de FreeMEM en píxeles, al estilo de los sprites que pinta una terminal
 * junto al fastfetch. Sale del logo de Gestión Experta (el ojo afilado), pasado a
 * una rejilla de 46 × 25 y coloreado en oscuro: el cuerpo casi negro con el borde de
 * neón (violeta a rojo), el iris de fuego y la pupila rasgada.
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

  const pixeles = []
  for (let y = 0; y < alto; y++) {
    for (let x = 0; x < ancho; x++) {
      const k = en(x, y)
      if (k === '.') continue
      const t = x / (ancho - 1)
      let c
      if (k === '#') {
        const neon = degradado(NEON, t)
        if (vecinos(x, y).includes('.')) c = neon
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
