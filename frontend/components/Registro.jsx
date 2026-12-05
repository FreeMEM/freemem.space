import Image from 'next/image'
import Link from 'next/link'
import { resumen, textoPlano } from '@/lib/contenido'

function Apunte({ e }) {
  const href = `/${e.slug}/`
  return (
    <li className="apunte">
      {/* Fuera del tabulador y del lector: el enlace del título lleva al mismo sitio.
          Las entradas sin imagen (muchas del archivo antiguo) muestran su tema. */}
      <Link href={href} className="apunte__imagen" tabIndex={-1} aria-hidden="true">
        {e.imagen ? (
          <Image src={e.imagen.src} fill sizes="(max-width: 700px) 100vw, (max-width: 1400px) 40vw, 28rem" alt="" />
        ) : (
          <span className="apunte__sin-imagen">{e.categorias[0]?.nombre || 'bitácora'}</span>
        )}
      </Link>
      <div className="apunte__cuerpo">
        <div className="apunte__meta">
          <time dateTime={e.fecha}>{e.fecha.slice(0, 10)}</time>
          {e.categorias.slice(0, 2).map(c => (
            <span key={c.id}>[{c.nombre}]</span>
          ))}
          <span>{href}</span>
        </div>
        <h3>
          <Link href={href}>{textoPlano(e.titulo)}</Link>
        </h3>
        <p>{resumen(e.extracto)}</p>
      </div>
    </li>
  )
}

/** Las entradas agrupadas por año, como las hojas de una bitácora */
export default function Registro({ entradas }) {
  const porAnio = []
  for (const e of entradas) {
    const anio = new Date(e.fecha).getFullYear()
    const ultimo = porAnio[porAnio.length - 1]
    if (ultimo?.anio === anio) ultimo.entradas.push(e)
    else porAnio.push({ anio, entradas: [e] })
  }
  return porAnio.map(({ anio, entradas }) => (
    <section className="anio" key={anio} aria-labelledby={`anio-${anio}`}>
      <h2 id={`anio-${anio}`}>{anio}</h2>
      <ol className="registro">
        {entradas.map(e => (
          <Apunte key={e.id} e={e} />
        ))}
      </ol>
    </section>
  ))
}
