import Link from 'next/link'
import { FICHA, PERSONA } from '@/lib/portfolio'
import { OJO, TIRAS } from '@/lib/ojo'

// Los colores de la terminal, para los iconos de la ficha y la fila de puntos
const PALETA = ['#ff7272', '#9bff7f', '#ffe372', '#7fd4ff', '#c48cff', '#5fe0d0', '#f2f2f2', '#7a7a7a']
const ICONOS = ['◆', '▲', '■', '▶', '●', '◈', '◷', '✦', '⌂', '◉']

/** El ojo de FreeMEM en píxeles, como el sprite que acompaña a un fastfetch */
function Sprite() {
  return (
    <svg className="ficha__sprite" viewBox={`0 0 ${OJO.ancho} ${OJO.alto}`} shapeRendering="crispEdges" aria-hidden="true">
      {TIRAS.map(([x, y, largo, c]) => (
        <rect key={`${x},${y}`} x={x} y={y} width={largo + 0.02} height="1.02" fill={c} />
      ))}
    </svg>
  )
}

export default function Presentacion() {
  return (
    <section className="heroe" aria-labelledby="heroe-titulo">
      <div className="ventana ventana--foco">
        <div className="ventana__barra" translate="no">
          <span>terminator · freemem@shiva:~</span>
          <span>zsh</span>
        </div>
        <div className="ventana__cuerpo terminal">
          <p className="orden" translate="no">whoami</p>
          <p className="salida">
            {PERSONA.nombre} <span className="tenue">({PERSONA.alias})</span>
          </p>
          <p className="orden" translate="no">cat ~/rol</p>
          <p className="salida">{PERSONA.titulo}</p>
          <h1 id="heroe-titulo">
            {PERSONA.rol}.<br />
            <span className="acento">{PERSONA.lema}</span>
          </h1>
          <p className="heroe__areas tenue">{PERSONA.areas}</p>
          <p className="heroe__resumen">{PERSONA.resumen}</p>
          <p className="nota-shell">{PERSONA.frase}</p>
          <div className="acciones">
            <Link className="boton" href="#proyectos">./proyectos</Link>
            <Link className="boton boton--borde" href="/blog/">./bitácora</Link>
            <Link className="boton boton--borde" href="/curriculum-vitae/">./cv</Link>
            <span className="cursor" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="ventana">
        <div className="ventana__barra" translate="no">
          <span>fastfetch</span>
          <span>1/2</span>
        </div>
        <div className="ventana__cuerpo ficha">
          <Sprite />
          <div className="ficha__datos">
            <p className="ficha__usuario">
              <span className="acento">freemem</span>@<span className="acento">freemem.space</span>
            </p>
            <p className="ficha__raya" aria-hidden="true"><span>◉</span></p>
            <dl>
              {FICHA.map(([clave, valor], i) => (
                <div key={clave}>
                  <dt translate="no">
                    <span aria-hidden="true" style={{ color: PALETA[i % 6] }}>{ICONOS[i]}</span> {clave}
                  </dt>{' '}
                  <dd><span className="tenue" aria-hidden="true">-&gt;</span> {valor}</dd>
                </div>
              ))}
            </dl>
            <p className="ficha__raya" aria-hidden="true"><span>◉</span></p>
            <p className="ficha__paleta" aria-hidden="true">
              {PALETA.map(c => (
                <i key={c} style={{ color: c }}>◉</i>
              ))}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
