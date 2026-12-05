import { getCategorias, getSitio, getTodasCompletas, SITE_URL } from '@/lib/wordpress'
import { lineaIndice, cabeceraMarkdown } from '@/lib/markdown'
import { textoPlano } from '@/lib/contenido'
import { CORREO, DESTACADOS, ENLACES, PERSONA, PROYECTOS } from '@/lib/portfolio'
import { EXPERIENCIA, periodo } from '@/lib/cv'

/** Índice del sitio para modelos de lenguaje (https://llmstxt.org) */
export async function GET() {
  const [sitio, entradas, paginas, categorias] = await Promise.all([
    getSitio(),
    getTodasCompletas('posts'),
    getTodasCompletas('pages'),
    getCategorias(),
  ])
  const porTema = categorias
    .filter(c => c.slug !== 'portada')
    .map(c => {
      const suyas = entradas.filter(e => e.categorias[0]?.id === c.id)
      return suyas.length ? `## ${c.nombre}\n\n${suyas.map(lineaIndice).join('\n')}` : ''
    })
    .filter(Boolean)
  const sinTema = entradas.filter(e => !e.categorias.length || e.categorias[0].slug === 'portada')
  const proyecto = p => `- [${p.id}](${p.url || `https://github.com/FreeMEM/${p.repo}`}): ${p.desc}`
  const texto = `# ${sitio.nombre}

> Web de ${PERSONA.nombre} (${PERSONA.alias}), ${PERSONA.rol.toLowerCase()} en ${PERSONA.lugar} que construye con agentes de IA. La portada presenta su trabajo y proyectos, el currículum está en ${SITE_URL}/curriculum-vitae/ y su blog, en español y con entradas desde 2004, en ${SITE_URL}/blog/.

## Sobre el autor

${PERSONA.nombre} es ${PERSONA.titulo.replace(' · ', ' y ')} (${PERSONA.areas.toLowerCase()}). Diseña sistemas de software complejos con arquitecturas modulares y tecnologías open source, y los construye con agentes de IA como parte del proceso de ingeniería. Lleva 30 años en ingeniería de software y usa Linux desde 1998. Su lema: "${PERSONA.frase}"

- Currículum: ${SITE_URL}/curriculum-vitae/ (en Markdown: ${SITE_URL}/curriculum-vitae/index.md)
- Trayectoria: ${EXPERIENCIA.map(x => `${x.org} (${periodo(x)})`).join('; ')}
- Contacto: ${CORREO} · ${ENLACES.github}${ENLACES.linkedin ? ` · ${ENLACES.linkedin}` : ''}

## Proyectos

${PROYECTOS.map(proyecto).join('\n')}

Destacados: ${DESTACADOS.map(d => `${d.nombre} (${d.resultado})`).join(' · ')}

## Blog

Temas: Amiga y retroinformática, programación (Dash, un lenguaje para AmigaOS), administración de sistemas GNU/Linux, robótica, software libre y derechos digitales. Cada entrada tiene su versión en Markdown en la misma dirección terminada en \`index.md\`. Todo el texto junto está en ${SITE_URL}/llms-full.txt. Las entradas anteriores a 2006 se rescataron de old.tapiasbravo.com y algunas las escribieron otras personas: lo indica cada una.

${porTema.join('\n\n')}
${sinTema.length ? `\n## Otras entradas\n\n${sinTema.map(lineaIndice).join('\n')}\n` : ''}
## Páginas

${paginas.filter(p => p.slug !== 'curriculum-vitae').map(lineaIndice).join('\n')}
- [Currículum](${SITE_URL}/curriculum-vitae/index.md): ${PERSONA.rol.toLowerCase()}, proyectos y experiencia

## Optional

- [RSS](${SITE_URL}/feed/): las últimas entradas
- [Mapa del sitio](${SITE_URL}/sitemap.xml)
- [Código de esta web](https://github.com/FreeMEM/freemem.space)
`
  return new Response(texto, { headers: cabeceraMarkdown })
}
