'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

/** Los espacios de trabajo de la barra, como en niri */
const ESCRITORIOS = [
  { n: 1, nombre: '~', ruta: '/' },
  { n: 2, nombre: 'proyectos', ruta: '/#proyectos' },
  { n: 3, nombre: 'bitácora', ruta: '/blog/' },
  { n: 4, nombre: 'cv', ruta: '/curriculum-vitae/' },
  { n: 5, nombre: 'contacto', ruta: '#contacto' },
]

/** En qué escritorio estamos: todo lo que no es portada ni CV es del blog */
function actual(ruta) {
  if (ruta === '/') return 1
  if (ruta.startsWith('/curriculum-vitae')) return 4
  return 3
}

export default function Escritorios() {
  const ruta = usePathname() || '/'
  const activo = actual(ruta)
  return (
    <>
      <nav className="escritorios" aria-label="Secciones">
        {ESCRITORIOS.map(e => (
          <Link key={e.n} href={e.ruta} aria-current={e.n === activo ? 'page' : undefined}>
            <span aria-hidden="true">{e.n} </span>
            {e.nombre}
          </Link>
        ))}
      </nav>
      <span className="barra__ruta" aria-hidden="true">
        freemem@freemem.space:{ruta === '/' ? '~' : ruta.replace(/\/$/, '')}
      </span>
    </>
  )
}
