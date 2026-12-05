import Image from 'next/image'
import Link from 'next/link'
import { CAPACIDADES, TRAYECTORIA } from '@/lib/portfolio'
import { textoPlano } from '@/lib/contenido'

export function Capacidades() {
  return (
    <section className="seccion" aria-labelledby="capacidades-titulo">
      <h2 id="capacidades-titulo" className="orden" translate="no">
        cat /proc/capacidades
      </h2>
      <div className="capacidades">
        {CAPACIDADES.map(([nombre, texto]) => (
          <div key={nombre} className="panel">
            <h3 className="acento">{nombre}</h3>
            <p>{texto}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Trayectoria() {
  return (
    <section id="trayectoria" className="seccion" aria-labelledby="trayectoria-titulo">
      <h2 id="trayectoria-titulo" className="orden" translate="no">
        git log --oneline carrera
      </h2>
      <ol className="panel gitlog">
        {TRAYECTORIA.map(t => (
          <li key={t.fecha}>
            <span className="acento" aria-hidden="true">*</span> <time className="amarillo">{t.fecha}</time>{' '}
            {t.ref && <span className="rojo">({t.ref}) </span>}
            <strong>{t.org}</strong> <span className="tenue">· {t.rol}</span>
          </li>
        ))}
      </ol>
      <Link className="acento enlace-mono" href="/curriculum-vitae/">
        /curriculum-vitae/ · el CV completo →
      </Link>
    </section>
  )
}

export function UltimasEntradas({ entradas, total }) {
  return (
    <section className="seccion" aria-labelledby="ultimas-titulo">
      <h2 id="ultimas-titulo" className="orden" translate="no">
        tail -n {entradas.length} /var/log/bitácora
      </h2>
      <ul className="panel cola">
        {entradas.map(e => (
          <li key={e.id}>
            <Link href={`/${e.slug}/`}>
              <span className="cola__imagen">
                {e.imagen && <Image src={e.imagen.src} fill sizes="9rem" alt="" />}
              </span>
              <span className="cola__texto">
                <span className="meta-mono">
                  {e.fecha.slice(0, 10)} {e.categorias[0] && <span className="amarillo">[{e.categorias[0].nombre}]</span>} /{e.slug}/
                </span>
                <span className="cola__titulo">{textoPlano(e.titulo)}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <Link className="acento enlace-mono" href="/blog/">
        /blog/ · {total ? `las ${total} entradas` : 'todas las entradas'} →
      </Link>
    </section>
  )
}
