import { PIPELINE } from '@/lib/portfolio'

const numero = new Intl.NumberFormat('es-ES')
const mesAnio = new Intl.DateTimeFormat('es-ES', { month: 'short', year: 'numeric', timeZone: 'UTC' })
const mes = f => mesAnio.format(new Date(`${f}T00:00:00Z`)).replace('.', '')

function Panel({ titulo, valor, acento }) {
  return (
    <div className="panel stat">
      <div className="panel__titulo">{titulo}</div>
      <div className={`stat__valor${acento ? ' acento' : ''}`}>{valor}</div>
    </div>
  )
}

/** Barras por semana; las semanas fuertes (≥20 % del pico) van en el color de acento */
function Serie({ c }) {
  const max = c.pico.n || 1
  const primera = c.semanas[0].inicio
  const ultima = c.semanas[c.semanas.length - 1].inicio
  return (
    <figure className="panel serie">
      <figcaption className="panel__cabeza">
        <span>contribuciones / semana</span>
        <span className="tenue">
          {mes(primera)} → {mes(ultima)} · github.com/FreeMEM
        </span>
      </figcaption>
      <div
        className="serie__barras"
        role="img"
        aria-label={`Contribuciones en GitHub por semana durante el último año: ${numero.format(c.total)} en total, con un pico de ${numero.format(c.pico.n)} la semana del ${c.pico.inicio}.`}
      >
        {c.semanas.map(s => (
          <i
            key={s.inicio}
            title={`${s.inicio}: ${numero.format(s.n)}`}
            className={s.n >= max * 0.2 ? 'fuerte' : undefined}
            style={{ height: `${Math.max(1, (s.n / max) * 100)}%` }}
          />
        ))}
      </div>
      <p className="tenue serie__nota">
        El salto no es teclear más rápido. Es dirigir varios agentes a la vez sobre una arquitectura que ya está pensada.
      </p>
    </figure>
  )
}

export default function Metricas({ contribuciones, repos, entradas }) {
  return (
    <>
      <section className="stats" aria-label="Métricas">
        {contribuciones && <Panel titulo="contribuciones GitHub · 12 meses" valor={numero.format(contribuciones.total)} acento />}
        {contribuciones && <Panel titulo={`pico semanal · ${mes(contribuciones.pico.inicio)}`} valor={numero.format(contribuciones.pico.n)} />}
        {repos != null && <Panel titulo={`repos propios activos en ${new Date().getFullYear()}`} valor={repos} />}
        {entradas > 0 && <Panel titulo="entradas en la bitácora" valor={entradas} />}
      </section>

      <section className="fila-paneles">
        {contribuciones && <Serie c={contribuciones} />}
        <div className="panel pipeline">
          <div className="panel__cabeza">
            <span>
              cómo trabajo <span className="tenue">· pipeline</span>
            </span>
          </div>
          <ol>
            {PIPELINE.map(([paso, detalle], i) => (
              <li key={paso} className={paso === 'agentes' ? 'activo' : undefined}>
                <span className="acento">
                  {String(i + 1).padStart(2, '0')} {paso}
                </span>{' '}
                <span className="tenue">· {detalle}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
