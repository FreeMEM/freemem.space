/**
 * El ojo de FreeMEM: el del logo de Gestión Experta, tal cual, en vectorial.
 * Las formas y colores salen de gestionexperta_logo_alone.svg (Inkscape) sin tocar;
 * el viewBox recorta solo el ojo.
 */

const GIRO = 'matrix(0.98656507,0.16336882,-0.16336882,0.98656507,47.346394,-686.33267)'
const GRIS = '#7c7c7c'

export const OJO = {
  viewBox: '99.5 88 165.5 94.5',
  formas: [
    // Párpado de abajo
    {
      d: 'm 226.57477,172.7053 c 22.02439,-10.81643 35.68542,-28.38959 37.79035,-45.56352 -8.34608,8.24657 -22.85021,22.51596 -35.48351,27.42997 -60.03884,23.3535 -84.99399,-9.10402 -111.38995,-21.33011 0.94601,2.50949 20.67139,25.81809 22.25085,28.16132 15.08869,22.38523 53.98785,27.43262 86.83226,11.30234 z',
      fill: GRIS,
    },
    // Párpado de arriba
    {
      d: 'M 180.17579,88.295066 99.938216,117.27008 c 0,0 49.354434,-16.98488 154.136584,13.4893 l 5.30371,-5.97702 -79.20272,-36.487294 z',
      fill: GRIS,
    },
    // Iris
    {
      d: 'm 311.60833,787.65295 a 26.831688,26.606211 0 1 1 -53.66338,0 26.831688,26.606211 0 1 1 53.66338,0 z',
      fill: '#e6e6e6',
      stroke: GRIS,
      transform: GIRO,
    },
    // Brillo
    {
      d: 'm 299.88356,777.28101 a 14.655964,13.979534 0 1 1 -29.31192,0 14.655964,13.979534 0 1 1 29.31192,0 z',
      fill: '#ffffff',
      stroke: GRIS,
      transform: GIRO,
    },
  ],
}

/** El ojo como texto SVG, para generar el favicon */
export function ojoSvg({ fondo } = {}) {
  const [x, y, w, h] = OJO.viewBox.split(' ').map(Number)
  const lado = w + 16
  const vb = `${x - 8} ${y - (lado - h) / 2} ${lado} ${lado}`
  const caja = fondo ? `<rect x="${x - 8}" y="${y - (lado - h) / 2}" width="${lado}" height="${lado}" rx="28" fill="${fondo}"/>` : ''
  const formas = OJO.formas
    .map(f => `<path d="${f.d}" fill="${f.fill}"${f.stroke ? ` stroke="${f.stroke}" stroke-width="10" stroke-linejoin="round"` : ''}${f.transform ? ` transform="${f.transform}"` : ''}/>`)
    .join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${caja}${formas}</svg>\n`
}
