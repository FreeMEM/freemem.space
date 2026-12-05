import DatosEstructurados from '@/components/DatosEstructurados'
import { Capacidades } from '@/components/inicio/Carrera'
import { Destacados, Unidades } from '@/components/inicio/Proyectos'
import { EXPERIENCIA, HERRAMIENTAS, IDIOMAS, PRESENTACION, TITULAR, periodo } from '@/lib/cv'
import { CORREO, ENLACES, PERSONA } from '@/lib/portfolio'
import { SITE_URL } from '@/lib/wordpress'

const DESCRIPCION =
  'Currículum de Francisco A. Tapias Bravo: arquitecto de sistemas que construye con agentes de IA. Proyectos, experiencia desde 2001 y herramientas.'

export const metadata = {
  title: `Currículum · ${PERSONA.nombre}`,
  description: DESCRIPCION,
  alternates: {
    canonical: `${SITE_URL}/curriculum-vitae/`,
    types: { 'text/markdown': `${SITE_URL}/curriculum-vitae/index.md` },
  },
  openGraph: { type: 'profile', title: `${PERSONA.nombre} · ${TITULAR}`, description: DESCRIPCION },
}

export default function Curriculum() {
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: `${SITE_URL}/curriculum-vitae/`,
    mainEntity: {
      '@type': 'Person',
      name: PERSONA.nombre,
      alternateName: PERSONA.alias,
      jobTitle: PERSONA.rol,
      email: `mailto:${CORREO}`,
      url: SITE_URL,
      sameAs: Object.values(ENLACES).filter(Boolean),
      address: { '@type': 'PostalAddress', addressLocality: 'Fuengirola', addressRegion: 'Málaga', addressCountry: 'ES' },
    },
  }

  return (
    <article className="cv">
      <DatosEstructurados datos={ld} />
      <header className="cabeza-entrada">
        <p className="orden cabeza-entrada__ruta">cat /curriculum-vitae/</p>
        <h1>{PERSONA.nombre}</h1>
        <p className="cv__titular acento">{TITULAR}</p>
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
          <h2 id="cv-presentacion" className="orden">cat ~/presentación</h2>
          <div className="panel cv__presentacion">
            {PRESENTACION.map(p => (
              <p key={p}>{p}</p>
            ))}
            <p className="nota-shell">{PERSONA.frase}</p>
          </div>
        </section>

        <Capacidades />

        <section className="seccion" aria-labelledby="cv-proyectos">
          <h2 id="cv-proyectos" className="orden">ls ~/proyectos</h2>
          <Destacados />
          <Unidades />
        </section>

        <section className="seccion" aria-labelledby="cv-experiencia">
          <h2 id="cv-experiencia" className="orden">git log carrera</h2>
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
          <h2 id="cv-herramientas" className="orden">ls /usr/bin</h2>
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
