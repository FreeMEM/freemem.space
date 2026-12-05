import { permanentRedirect } from 'next/navigation'
import DatosEstructurados from '@/components/DatosEstructurados'
import Presentacion from '@/components/inicio/Presentacion'
import Metricas from '@/components/inicio/Metricas'
import Proyectos from '@/components/inicio/Proyectos'
import { Capacidades, Trayectoria, UltimasEntradas } from '@/components/inicio/Carrera'
import { getEntradas, getSitio, SITE_URL } from '@/lib/wordpress'
import { getContribuciones, getReposActivos } from '@/lib/github'
import { CAPACIDADES, CORREO, ENLACES, PERSONA } from '@/lib/portfolio'
import { textoPlano } from '@/lib/contenido'

export const metadata = {
  title: { absolute: `${PERSONA.nombre} · ${PERSONA.rol} · FreeMEM` },
  description: `${PERSONA.rol}. ${PERSONA.lema} ${PERSONA.resumen}`,
  alternates: { canonical: `${SITE_URL}/` },
}

const API_URL = process.env.WORDPRESS_API_URL || 'http://localhost:8080/wp-json'

/** Los enlaces cortos de WordPress (/?p=123, /?page_id=16) siguen llevando a su entrada */
async function slugDe(tipo, id) {
  try {
    const res = await fetch(`${API_URL}/wp/v2/${tipo}/${Number(id)}?_fields=slug`, { next: { revalidate: 86400, tags: ['wp'] } })
    return res.ok ? (await res.json()).slug : null
  } catch {
    return null
  }
}

export default async function Inicio({ searchParams }) {
  const { p, page_id: pageId, s } = await searchParams
  if (s) permanentRedirect(`/buscar/?q=${encodeURIComponent(s)}`)
  if (p || pageId) {
    const slug = (p && (await slugDe('posts', p))) || (await slugDe('pages', pageId || p))
    if (slug) permanentRedirect(`/${slug}/`)
  }

  const [sitio, ultimas, contribuciones, repos] = await Promise.all([
    getSitio(),
    getEntradas({ porPagina: 5 }),
    getContribuciones(),
    getReposActivos(),
  ])
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        name: sitio.nombre,
        description: textoPlano(sitio.descripcion),
        url: `${SITE_URL}/`,
        inLanguage: 'es-ES',
        potentialAction: { '@type': 'SearchAction', target: `${SITE_URL}/buscar/?q={q}`, 'query-input': 'required name=q' },
      },
      {
        '@type': 'ProfilePage',
        url: `${SITE_URL}/`,
        mainEntity: {
          '@type': 'Person',
          name: 'Francisco Tapias Bravo',
          alternateName: 'FreeMEM',
          jobTitle: PERSONA.rol,
          email: `mailto:${CORREO}`,
          description: PERSONA.resumen,
          url: SITE_URL,
          homeLocation: { '@type': 'Place', name: PERSONA.lugar },
          knowsAbout: CAPACIDADES.map(([nombre]) => nombre),
          sameAs: Object.values(ENLACES).filter(Boolean),
        },
      },
    ],
  }
  return (
    <div className="inicio">
      <DatosEstructurados datos={ld} />
      <Presentacion />
      <Metricas contribuciones={contribuciones} repos={repos} entradas={ultimas.total} />
      <Proyectos />
      <Capacidades />
      <div className="dos-columnas">
        <Trayectoria />
        <UltimasEntradas entradas={ultimas.entradas} total={ultimas.total} />
      </div>
    </div>
  )
}
