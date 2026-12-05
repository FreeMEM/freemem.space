import { DESTACADOS, ESTADOS, PROYECTOS } from '@/lib/portfolio'

const enlace = p => p.url || (p.repo ? `https://github.com/FreeMEM/${p.repo}` : null)

/** La tabla de proyectos, como un systemctl list-units */
export function Unidades() {
  return (
    <div className="panel tabla-desliza">
      <table className="unidades">
        <thead>
          <tr>
            <th scope="col">UNIDAD</th>
            <th scope="col">CAPA</th>
            <th scope="col">STACK</th>
            <th scope="col">ESTADO</th>
            <th scope="col">DESCRIPCIÓN</th>
          </tr>
        </thead>
        <tbody>
          {PROYECTOS.map(p => (
            <tr key={p.id}>
              <td translate="no">{enlace(p) ? <a href={enlace(p)}>{p.id}</a> : p.id}</td>
              <td className="tenue">{p.capa}</td>
              <td translate="no">{p.stack}</td>
              <td className={`estado estado--${p.estado}`}>● {ESTADOS[p.estado]}</td>
              <td className="unidades__desc">{p.desc}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Los proyectos destacados: problema, arquitectura, ingeniería y resultado */
export function Destacados() {
  return (
    <div className="destacados">
      {DESTACADOS.map(d => (
        <article key={d.nombre} className="panel destacado">
          <header>
            <h3>{d.nombre}</h3>
            <span className="tenue">{d.etiqueta}</span>
          </header>
          <dl>
            <dt>problema</dt>
            <dd>{d.problema}</dd>
            <dt>arquitectura</dt>
            <dd>{d.arquitectura}</dd>
            <dt>ingeniería</dt>
            <dd>{d.ingenieria}</dd>
            <dt>resultado</dt>
            <dd>{d.resultado}</dd>
          </dl>
          <a className="acento" href={d.url}>
            {d.textoEnlace} →
          </a>
        </article>
      ))}
    </div>
  )
}

export default function Proyectos() {
  return (
    <section id="proyectos" className="seccion" aria-labelledby="proyectos-titulo">
      <h2 id="proyectos-titulo" className="orden" translate="no">
        systemctl list-units --type=proyecto
      </h2>
      <Unidades />
      <Destacados />
    </section>
  )
}
