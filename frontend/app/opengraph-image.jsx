import { ImageResponse } from 'next/og'
import { OJO, TIRAS } from '@/lib/ojo'
import { PERSONA } from '@/lib/portfolio'

// La imagen que sale al compartir la web en redes y mensajería, y la de la persona
// en los datos estructurados. Las entradas del blog llevan la suya.
export const alt = `${PERSONA.nombre} · ${PERSONA.rol}. ${PERSONA.lema}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const ojo = () => {
  const rects = TIRAS.map(([x, y, largo, c]) => `<rect x="${x}" y="${y}" width="${largo}" height="1" fill="${c}"/>`).join('')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${OJO.ancho} ${OJO.alto}" shape-rendering="crispEdges">${rects}</svg>`
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`
}

export default function Imagen() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', background: '#0b0b0b', padding: 40 }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', border: '2px solid #9bff7f', borderRadius: 14, background: '#121212' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '16px 28px', borderBottom: '1px solid #2a2a2a', color: '#9a9a9a', fontSize: 24 }}>
            <span>freemem@freemem.space:~</span>
            <span>zsh</span>
          </div>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', padding: '0 48px', gap: 48 }}>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              <div style={{ color: '#9a9a9a', fontSize: 28 }}>$ whoami</div>
              <div style={{ color: '#e2e2e2', fontSize: 52, fontWeight: 700, marginTop: 8 }}>{PERSONA.nombre}</div>
              <div style={{ color: '#e2e2e2', fontSize: 40, marginTop: 28 }}>{`${PERSONA.rol}.`}</div>
              <div style={{ color: '#9bff7f', fontSize: 40, fontWeight: 700 }}>{PERSONA.lema}</div>
              <div style={{ color: '#9a9a9a', fontSize: 26, marginTop: 28 }}>freemem.space · CV · proyectos · bitácora</div>
            </div>
            <img src={ojo()} width={OJO.ancho * 7} height={OJO.alto * 7} alt="" />
          </div>
        </div>
      </div>
    ),
    size,
  )
}
