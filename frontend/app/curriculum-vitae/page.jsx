import DatosEstructurados from '@/components/DatosEstructurados'
import { Capacidades } from '@/components/inicio/Carrera'
import { Destacados, Unidades } from '@/components/inicio/Proyectos'
import { ACTUALIZADO, EXPERIENCIA, HERRAMIENTAS, IDIOMAS, PRESENTACION, TITULAR, periodo } from '@/lib/cv'
import { CORREO, ENLACES, PERSONA, personaLD, proyectosLD } from '@/lib/portfolio'
import { SITE_URL } from '@/lib/wordpress'

const DESCRIPCION =
  'Currículum de Francisco A. Tapias Bravo (FreeMEM): arquitecto de sistemas que construye con agentes de IA. Proyectos, experiencia y herramientas.'

export const metadata = {
  title: { absolute: `Currículum de ${PERSONA.nombre} · ${PERSONA.rol}` },
  description: DESCRIPCION,
  alternates: {
    canonical: `${SITE_URL}/curriculum-vitae/`,
    types: { 'text/markdown': `${SITE_URL}/curriculum-vitae/index.md` },
  },
  openGraph: { type: 'profile', title: `Currículum de ${PERSONA.nombre}`, description: DESCRIPCION, url: `${SITE_URL}/curriculum-vitae/` },
}

export default function Curriculum() {
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        url: `${SITE_URL}/curriculum-vitae/`,
        name: `Currículum de ${PERSONA.nombre}`,
        inLanguage: 'es-ES',
        dateModified: ACTUALIZADO,
        mainEntity: personaLD(SITE_URL),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Currículum', item: `${SITE_URL}/curriculum-vitae/` },
        ],
      },
      proyectosLD(SITE_URL),
    ],
  }

  return (
    <article className="cv">
      <DatosEstructurados datos={ld} />
      <header className="cabeza-entrada">
        <p className="orden cabeza-entrada__ruta" translate="no">cat /curriculum-vitae/</p>
        <h1>{PERSONA.nombre}</h1>
        <p className="cv__titular acento">{TITULAR}</p>
        <p className="cv__areas tenue">{PERSONA.areas}</p>
        <ul className="cv__contacto">
          <li>{PERSONA.lugar}</li>
          <li><a href={`mailto:${CORREO}`}>{CORREO}</a></li>
          <li><a href={ENLACES.github}>github.com/FreeMEM</a></li>
          {ENLACES.linkedin && <li><a href={ENLACES.linkedin}>LinkedIn</a></li>}
          <li><a href="/curriculum-vitae/index.md">en texto (Markdown)</a></li>
        </ul>
      </header>

      <div className="cv__cuerpo">
        <section className="seccion" aria-labelledby="cv-presentacion">
          <h2 id="cv-presentacion" className="orden" translate="no">cat ~/presentación</h2>
          <div className="panel cv__presentacion">
            {PRESENTACION.map(p => (
              <p key={p}>{p}</p>
            ))}
            <p className="nota-shell">{PERSONA.frase}</p>
          </div>
        </section>

        <Capacidades />

        <section className="seccion" aria-labelledby="cv-proyectos">
          <h2 id="cv-proyectos" className="orden" translate="no">ls ~/proyectos</h2>
          <Destacados />
          <Unidades />
        </section>

        <section className="seccion" aria-labelledby="cv-experiencia">
          <h2 id="cv-experiencia" className="orden" translate="no">git log carrera</h2>
          <ol className="cv__experiencia">
            {EXPERIENCIA.map(x => (
              <li key={`${x.desde}-${x.org}`} className="panel">
                <p className="cv__periodo amarillo">{periodo(x)}</p>
                <h3>
                  {x.rol} <span className="acento">· {x.org}</span>
                  {x.lugar && <span className="tenue"> · {x.lugar}</span>}
                </h3>
                {x.puntos.length > 0 && (
                  <ul>
                    {x.puntos.map(p => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </section>

        <section className="seccion" aria-labelledby="cv-herramientas">
          <h2 id="cv-herramientas" className="orden" translate="no">ls /usr/bin</h2>
          <dl className="panel cv__herramientas">
            {HERRAMIENTAS.map(([nombre, texto]) => (
              <div key={nombre}>
                <dt className="acento">{nombre}</dt>
                <dd>{texto}</dd>
              </div>
            ))}
            <div>
              <dt className="acento">idiomas</dt>
              <dd>{IDIOMAS.map(([n, t]) => `${n}, ${t}`).join(' · ')}</dd>
            </div>
          </dl>
        </section>
      </div>
    </article>
  )
}
