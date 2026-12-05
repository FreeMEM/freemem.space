'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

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

/** Qué sección se está viendo: los proyectos de la portada o el pie de contacto */
function seccionVisible(ruta) {
  // En una página corta el pie se ve sin bajar: entonces solo cuenta si se pidió
  const pie = document.getElementById('contacto')
  const bajado = window.scrollY > 0 || window.location.hash === '#contacto'
  const alFinal = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4
  if (pie && bajado && (alFinal || pie.getBoundingClientRect().top < window.innerHeight * 0.6)) return 5
  const proyectos = ruta === '/' && document.getElementById('proyectos')
  if (proyectos) {
    const { top, bottom } = proyectos.getBoundingClientRect()
    if (top < window.innerHeight * 0.4 && bottom > window.innerHeight * 0.4) return 2
  }
  return null
}

export default function Escritorios() {
  const ruta = usePathname() || '/'
  const [seccion, setSeccion] = useState(null)

  // Al desplazarse (y al pulsar un enlace con #) se marca el escritorio de la sección
  useEffect(() => {
    let pendiente = false
    const mirar = () => {
      if (pendiente) return
      pendiente = true
      requestAnimationFrame(() => {
        pendiente = false
        setSeccion(seccionVisible(ruta))
      })
    }
    mirar()
    window.addEventListener('scroll', mirar, { passive: true })
    window.addEventListener('resize', mirar)
    window.addEventListener('hashchange', mirar)
    return () => {
      window.removeEventListener('scroll', mirar)
      window.removeEventListener('resize', mirar)
      window.removeEventListener('hashchange', mirar)
    }
  }, [ruta])

  const activo = seccion ?? actual(ruta)
  const camino = activo === 2 ? '~/proyectos' : ruta === '/' ? '~' : ruta.replace(/\/$/, '')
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
      <span className="barra__ruta" aria-hidden="true" translate="no">
        freemem@freemem.space:{camino}
      </span>
    </>
  )
}
