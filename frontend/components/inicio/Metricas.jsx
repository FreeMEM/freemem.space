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

export default function Metricas({ contribuciones, repos, entradas }) {
  return (
    <>
      <section className="stats" aria-label="Métricas">
        {contribuciones && <Panel titulo="contribuciones GitHub · 12 meses" valor={numero.format(contribuciones.total)} acento />}
        {contribuciones && <Panel titulo={`pico semanal · ${mes(contribuciones.pico.inicio)}`} valor={numero.format(contribuciones.pico.n)} />}
        {repos != null && <Panel titulo={`repos propios activos en ${new Date().getFullYear()}`} valor={repos} />}
        {entradas > 0 && <Panel titulo="entradas en la bitácora" valor={entradas} />}
      </section>

      <section className="panel pipeline" aria-label="Cómo trabajo">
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
      </section>
    </>
  )
}
