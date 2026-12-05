/**
 * El currículum (/curriculum-vitae/). Antes lo pintaba el plugin Resume Builder de
 * WordPress; ahora vive aquí, junto a los datos de la portada (lib/portfolio.js), de
 * donde toma la persona, las capacidades y los proyectos.
 *
 * Orden: presentación, capacidades, proyectos, experiencia y, al final, herramientas.
 * Las tecnologías van en segundo plano: son herramientas, no la identidad profesional.
 */

import { CAPACIDADES, CORREO, DESTACADOS, ENLACES, PERSONA, PROYECTOS } from './portfolio'

export const TITULAR = 'Arquitecto de sistemas · Construyo con agentes de IA'

/** Fecha de la última revisión del contenido: va al sitemap y a los datos estructurados */
export const ACTUALIZADO = '2026-12-05'

export const PRESENTACION = [
  'Diseño y construyo sistemas de software completos: núcleos, lenguajes, plataformas e infraestructura. Defino su arquitectura, sus piezas, sus protocolos y sus modelos de datos, y los materializo con agentes de IA en la tecnología que pida el problema, aunque la esté aprendiendo sobre la marcha.',
  'Detrás hay 30 años construyendo software, Linux desde 1998, redes, alta disponibilidad, GIS y sistemas en producción. Esa experiencia es la que permite dirigir a los agentes: detectar errores de concepto, cuestionar decisiones de arquitectura y validar lo que construyen.',
  'No busco un empleo tradicional, pero estoy abierto a colaboraciones y a retos técnicos.',
]

export const EXPERIENCIA = [
  {
    desde: '2025-04',
    hasta: null,
    org: 'Independiente',
    rol: 'Arquitecto de sistemas y open source',
    puntos: [
      'Proyectos propios de punta a punta: un sistema operativo (DashOS), un lenguaje con su ecosistema (Dash, Hangar, Tachyon) y una plataforma de producto (TrainAlong).',
      'Backend de alto rendimiento en Rust (Axum) sobre ScyllaDB, PostgreSQL y TimescaleDB, pensado para escalar en horizontal.',
      'Servidores MCP (Model Context Protocol) que conectan plataformas y herramientas con agentes y modelos de lenguaje.',
      'Preparación de una auditoría del Esquema Nacional de Seguridad (ENS) y del cumplimiento del RGPD.',
    ],
  },
  {
    desde: '2021-06',
    hasta: '2025-04',
    org: '2AL Sistemas Verdes',
    lugar: 'en remoto',
    rol: 'Tech lead y arquitecto de sistemas',
    puntos: [
      'Arquitectura y dirección del equipo de MyTreeRisk, un sistema GIS de gestión del riesgo del arbolado, con buena acogida entre los clientes.',
      'Django REST Framework, React, Google Maps y deck.gl para ver y editar datos geoespaciales.',
      'Infraestructura propia sobre Linux, Proxmox, LXC y Docker, con HAProxy, Nginx, PostgreSQL y PostGIS, Redis, Celery, Grafana, Prometheus, Jenkins y Ansible.',
    ],
  },
  {
    desde: '2019-12',
    hasta: '2021-06',
    org: 'Cathedral Software',
    lugar: 'Málaga',
    rol: 'Backend sénior',
    puntos: [
      'Ingeniería de datos con Python, Django y Kubernetes.',
      'Refactorización de código de ciencia de datos con Spark y desarrollo sobre la API de Kubernetes y Helm.',
    ],
  },
  {
    desde: '2014-11',
    hasta: '2019-12',
    org: 'TTSS, Tecnología Turística Sistemas y Servicios',
    lugar: 'Torremolinos',
    rol: 'Analista de sistemas y desarrollador sénior',
    puntos: [
      'Big data, minería de datos y procesos ETL para clientes de habla inglesa.',
      'Arquitecturas con componentes libres: Linux, MySQL y MariaDB, Redis, Elasticsearch y Cassandra.',
    ],
  },
  {
    desde: '2010-08',
    hasta: '2016-07',
    org: 'Gestión Experta de Sistemas Computacionales',
    rol: 'Analista desarrollador',
    puntos: [
      'Aplicaciones de gestión en modo SaaS, cifrado de datos y sistemas de alta disponibilidad con Web2Py, Django, Ruby on Rails, MySQL Galera, MongoDB, Nginx y Proxmox.',
      'GEXtiendas (2013-2015): servicio para crear y gestionar tiendas online con PrestaShop, Magento y WooCommerce, en alta disponibilidad y repartido entre centros de datos de varios países.',
    ],
  },
  {
    desde: '2010-08',
    hasta: '2012-06',
    org: 'Spantel',
    rol: 'Desarrollador y administrador de redes y sistemas',
    puntos: ['Ruby on Rails, Django, jQuery, SQL Server y MySQL. Administración de sistemas GNU/Linux.'],
  },
  {
    desde: '2007-02',
    hasta: '2010-07',
    org: 'Irongate',
    rol: 'Responsable de desarrollo y soporte técnico, y de la sede de Málaga',
    puntos: ['Desarrollo en PHP, Python y C. Sistemas Linux empotrados. Análisis y diseño de sistemas y gestión de proyectos.'],
  },
  {
    desde: '2004-08',
    hasta: '2007-01',
    org: 'Inversiones Anlas',
    rol: 'Responsable de sistemas y desarrollo',
    puntos: ['Diseño de sistemas, desarrollo en C# y GTK# sobre Mono con MySQL, y administración GNU/Linux.'],
  },
  {
    desde: '2002-04',
    hasta: '2004-07',
    org: 'Genasys II Spain',
    lugar: 'Madrid',
    rol: 'Consultor sénior de sistemas Unix',
    puntos: [
      'Alta disponibilidad y clusters de alto rendimiento en Linux y Solaris: arquitectura, seguridad, migraciones y entornos críticos de grandes centros de datos.',
      'Soporte de nivel 3 y consultoría para Telefónica Móviles en sus sistemas de geolocalización, con GIS Genamap y colas de mensajes IBM MQSeries y Kannel.',
    ],
  },
  {
    desde: '2001-09',
    hasta: '2002-04',
    org: 'Andago',
    rol: 'Administrador de sistemas GNU/Linux',
    puntos: [],
  },
]

/** Herramientas, en segundo plano y agrupadas */
export const HERRAMIENTAS = [
  ['lenguajes', 'Rust, C, Dash, Python, TypeScript y SQL. Antes, PHP, Ruby y C#.'],
  ['backend y web', 'Axum, Django y DRF, Celery, React, Next.js, React Native y Expo, deck.gl.'],
  ['datos', 'PostgreSQL y PostGIS, TimescaleDB, ScyllaDB, Redis, MySQL y Galera, Elasticsearch, Cassandra.'],
  ['infraestructura', 'Linux desde 1998, Proxmox desde 2010, LXC, Docker, Kubernetes, HAProxy, Nginx, Ansible, Jenkins.'],
  ['observabilidad', 'Grafana, Prometheus y Loki.'],
  ['seguridad', 'ENS y RGPD, cortafuegos, ModSecurity, VPN y certificados.'],
  ['IA', 'Agentes de programación, servidores MCP y modelos locales.'],
]

export const IDIOMAS = [
  ['español', 'nativo'],
  ['inglés', 'básico'],
]

const fecha = f => (f ? f.replace('-', '/') : 'hoy')
export const periodo = x => `${fecha(x.desde)} – ${fecha(x.hasta)}`

/** El CV en Markdown, para /curriculum-vitae/index.md y /llms-full.txt */
export function cvMarkdown(siteUrl) {
  const l = []
  l.push(`# ${PERSONA.nombre}`, '', `**${TITULAR}**`, '')
  l.push(`${PERSONA.lugar} · ${CORREO} · ${ENLACES.github}${ENLACES.linkedin ? ` · ${ENLACES.linkedin}` : ''}`, '')
  l.push(`URL: ${siteUrl}/curriculum-vitae/ · actualizado el ${ACTUALIZADO}`, '')
  l.push(...PRESENTACION.flatMap(p => [p, '']))
  l.push(`> ${PERSONA.frase}`, '')
  l.push('## Capacidades', '', ...CAPACIDADES.map(([n, t]) => `- **${n}**: ${t}`), '')
  l.push('## Proyectos destacados', '')
  for (const d of DESTACADOS) {
    l.push(`### ${d.nombre}`, '', `${d.etiqueta} · ${d.url}`, '')
    l.push(`- **Problema**: ${d.problema}`, `- **Arquitectura**: ${d.arquitectura}`, `- **Ingeniería**: ${d.ingenieria}`, `- **Resultado**: ${d.resultado}`, '')
  }
  l.push('## Otros proyectos', '')
  for (const p of PROYECTOS) {
    const url = p.url || (p.repo ? `https://github.com/FreeMEM/${p.repo}` : '')
    l.push(`- **${p.id}** (${p.capa}, ${p.stack}): ${p.desc}${url ? ` ${url}` : ''}`)
  }
  l.push('', '## Experiencia', '')
  for (const x of EXPERIENCIA) {
    l.push(`### ${x.rol} · ${x.org}${x.lugar ? ` (${x.lugar})` : ''}`, '', periodo(x), '')
    if (x.puntos.length) l.push(...x.puntos.map(p => `- ${p}`), '')
  }
  l.push('## Herramientas', '', ...HERRAMIENTAS.map(([n, t]) => `- **${n}**: ${t}`), '')
  l.push('## Idiomas', '', ...IDIOMAS.map(([n, t]) => `- ${n}: ${t}`), '')
  return l.join('\n')
}
