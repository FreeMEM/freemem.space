/**
 * Lo que cuenta la portada: quién soy, qué construyo y por dónde he pasado.
 *
 * No viene de WordPress: cambia poco y se cambia aquí, en el repo. Lo que sí
 * cambia solo (contribuciones, repos, entradas) se pide en vivo; ver lib/github.js.
 */

export const PERSONA = {
  nombre: 'Francisco A. Tapias Bravo',
  alias: 'FreeMEM',
  rol: 'Arquitecto de sistemas',
  lema: 'Construyo con agentes de IA.',
  titulo: 'Software Systems Architect · AI-Native Developer',
  areas: 'Arquitectura de sistemas · Ingeniería de software · Open source',
  resumen:
    'Diseño sistemas de software complejos con arquitecturas modulares y tecnologías open source. Convierto ideas y requisitos en sistemas que funcionan: defino su arquitectura, sus piezas, sus protocolos, sus datos y su infraestructura. Los construyo con agentes de IA como parte del proceso de ingeniería, también en tecnologías que estoy aprendiendo. Detrás de cada decisión hay 30 años de ingeniería de software, Linux, redes y producción.',
  frase: 'No me especializo en un lenguaje. Me especializo en diseñar y construir sistemas.',
  lugar: 'Fuengirola, Málaga',
}

/** Las líneas de la ficha al estilo fastfetch */
export const FICHA = [
  ['rol', 'arquitecto de sistemas · AI-native'],
  ['uptime', '30+ años de ingeniería de software'],
  ['linux', 'desde 1998'],
  ['lenguajes', 'Rust · C · Dash · Python · TS'],
  ['infra', 'Proxmox · LXC · Docker · K8s'],
  ['datos', 'PostGIS · TimescaleDB · ScyllaDB'],
  ['ia', 'agentes · MCP · LLM locales'],
  ['wm', 'niri + DankMaterialShell'],
  ['lugar', 'Fuengirola, Málaga'],
  ['estado', 'abierto a colaboraciones'],
]

export const ENLACES = {
  github: 'https://github.com/FreeMEM',
  linkedin: 'https://www.linkedin.com/in/francisco-tapias-freemem/',
}

export const CORREO = 'devel@freemem.space'

/** Descripción corta (menos de 160 caracteres) para buscadores y redes */
export const DESCRIPCION =
  'Francisco A. Tapias Bravo (FreeMEM), arquitecto de sistemas de software y desarrollador AI-native: arquitecturas modulares, open source y agentes de IA.'

/** Temas que domina, para los datos estructurados (knowsAbout) */
export const TEMAS = [
  'Arquitectura de software',
  'Arquitectura de sistemas',
  'Desarrollo con agentes de IA',
  'Model Context Protocol',
  'Rust',
  'Linux',
  'Sistemas operativos',
  'Compiladores',
  'Sistemas distribuidos',
  'Alta disponibilidad',
  'Proxmox',
  'PostgreSQL',
  'GIS',
  'Esquema Nacional de Seguridad',
  'Commodore Amiga',
]

/**
 * La persona en schema.org, con un @id fijo para que la portada, el CV y las
 * entradas del blog hablen de la misma entidad.
 */
export function personaLD(siteUrl) {
  return {
    '@type': 'Person',
    '@id': `${siteUrl}/#persona`,
    name: PERSONA.nombre,
    alternateName: [PERSONA.alias, 'Francisco Tapias Bravo'],
    jobTitle: [PERSONA.rol, 'Software Systems Architect', 'AI-Native Developer'],
    description: DESCRIPCION,
    email: `mailto:${CORREO}`,
    url: `${siteUrl}/`,
    image: `${siteUrl}/opengraph-image/`,
    address: { '@type': 'PostalAddress', addressLocality: 'Fuengirola', addressRegion: 'Málaga', addressCountry: 'ES' },
    knowsAbout: TEMAS,
    knowsLanguage: ['es', 'en'],
    sameAs: Object.values(ENLACES).filter(Boolean),
  }
}

/** Los proyectos como obras de software de la persona */
export function proyectosLD(siteUrl) {
  return {
    '@type': 'ItemList',
    name: 'Proyectos de FreeMEM',
    itemListElement: PROYECTOS.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'SoftwareSourceCode',
        name: p.id,
        description: p.desc,
        url: p.url || (p.repo ? `https://github.com/FreeMEM/${p.repo}` : undefined),
        codeRepository: p.repo ? `https://github.com/FreeMEM/${p.repo}` : undefined,
        programmingLanguage: p.stack,
        author: { '@id': `${siteUrl}/#persona` },
      },
    })),
  }
}

/** Cómo trabajo, de la idea a producción */
export const PIPELINE = [
  ['idea', 'problema y restricciones'],
  ['arquitectura', 'PLAN.md, specs, decisiones'],
  ['agentes', 'sesiones en paralelo, sala limpia'],
  ['verificación', 'pruebas, QEMU, oráculos'],
  ['producción', 'Proxmox, Loki, Grafana'],
]

/**
 * estado: activo | alfa | desarrollo | produccion | reposo
 * repo: nombre en github.com/FreeMEM (si lo hay)
 */
export const PROYECTOS = [
  { id: 'dashos', capa: 'núcleo / SO', stack: 'Rust · C (Emu68)', estado: 'activo', repo: 'dashos', desc: 'SO propio: micronúcleo en Rust para Pi 4 y x86-64, con caja Amiga.' },
  { id: 'dash', capa: 'lenguaje', stack: 'C → C / A64', estado: 'activo', repo: 'dash', desc: 'Lenguaje que transpila a C para el Amiga y compila a ELF para DashOS.' },
  { id: 'hangar', capa: 'distribución', stack: 'Dash · Python', estado: 'activo', url: 'https://hangar.freemem.space', repo: 'hangar', desc: 'Catálogo, instalador y actualizador de software Amiga.' },
  { id: 'tachyon', capa: 'aplicación', stack: 'Dash · QuickJS', estado: 'alfa', repo: 'tachyon', desc: 'Navegador web para AmigaOS 3.x con HTTPS, CSS y JavaScript.' },
  { id: 'inferencia', capa: 'IA', stack: 'Dash · LLM local', estado: 'activo', repo: 'inferencia', desc: 'Un modelo que programa en el Amiga por ARexx, sin nube.' },
  { id: 'relevojit', capa: 'emulación', stack: 'Rust', estado: 'activo', repo: 'RelevoJIT', desc: 'Intérprete 680x0 y JIT x86-64 como biblioteca C.' },
  { id: 'malla', capa: 'escritorio', stack: 'Rust · GTK4', estado: 'activo', repo: 'malla', desc: 'Cliente Meshtastic para Linux: red en malla LoRa sin Internet.' },
  { id: 'trainalong', capa: 'plataforma', stack: 'Rust/Axum · Next · Expo', estado: 'desarrollo', url: 'https://trainalong.fit', desc: 'Planes y retos de creadores de fitness con seguimiento real.' },
  { id: 'dpms', capa: 'web', stack: 'Django · React', estado: 'produccion', url: 'https://dpms.freemem.space', repo: 'DPMS', desc: 'Gestión de demoparties para la scene.' },
  { id: 'amicachy', capa: 'distro', stack: 'Linux · archiso', estado: 'reposo', repo: 'AmiCachy', desc: 'CachyOS convertido en estación de trabajo Amiga.' },
]

export const ESTADOS = {
  activo: 'activo',
  alfa: 'alfa',
  desarrollo: 'desarrollo',
  produccion: 'producción',
  reposo: 'en reposo',
}

/** Las fichas largas: problema, arquitectura, ingeniería y resultado */
export const DESTACADOS = [
  {
    nombre: 'DashOS',
    etiqueta: 'núcleo · Rust · AArch64 + x86-64',
    url: 'https://github.com/FreeMEM/dashos',
    textoEnlace: 'github.com/FreeMEM/dashos',
    problema: 'Ejecutar binarios 68k con la API de AmigaOS en un sistema moderno, con memoria protegida y varios núcleos.',
    arquitectura: 'Micronúcleo propio con capacidades. La parte Amiga vive en una caja big-endian aislada, con Emu68 como JIT.',
    ingenieria: 'Todo el código unsafe en un módulo. Controladores fuera del núcleo. Especificaciones en sala limpia.',
    resultado: 'Arranca en QEMU con 4 núcleos, procesos, canales, USB y compositor.',
  },
  {
    nombre: 'Dash y su ecosistema',
    etiqueta: 'lenguaje · compilador',
    url: 'https://github.com/FreeMEM/dash',
    textoEnlace: 'github.com/FreeMEM/dash',
    problema: 'Programar el Amiga hoy sin pelear con el C de 1990.',
    arquitectura: 'Un lenguaje que transpila a C para el Amiga y compila a ELF (A64) para DashOS. Encima, un IDE, un gestor de paquetes y aplicaciones reales.',
    ingenieria: 'Forja (IDE), Hangar (paquetes), Tachyon (navegador), Fragua (juegos) y dashgit.',
    resultado: 'Un navegador web moderno escrito en Dash, funcionando en AmigaOS 3.x.',
  },
  {
    nombre: 'TrainAlong',
    etiqueta: 'plataforma · producto',
    url: 'https://trainalong.fit',
    textoEnlace: 'trainalong.fit',
    problema: 'Los creadores de fitness publican vídeos, pero sus seguidores no tienen dónde entrenarlos con seguimiento.',
    arquitectura: 'API en Rust/Axum sobre PostgreSQL y TimescaleDB, web en Next.js y app en Expo.',
    ingenieria: 'Retos como ediciones con fecha, series y 1RM, wearables y app en 11 idiomas.',
    resultado: 'Funciona de punta a punta; falta el correo y la salida pública.',
  },
]

export const CAPACIDADES = [
  ['arquitectura', 'Modularidad, límites claros entre piezas, escalado y mantenimiento a diez años.'],
  ['ingeniería con IA', 'Especificaciones para agentes, revisión, depuración y validación del código que escriben.'],
  ['sistemas y bajo nivel', 'Linux, núcleos, concurrencia, rendimiento y redes. Emulación y JIT.'],
  ['sistemas distribuidos', 'Bases de datos, alta disponibilidad, clusters, observabilidad, ENS y RGPD.'],
  ['producto', 'De la idea al servicio en marcha: GIS, SaaS, apps móviles y plataformas.'],
]

/** La carrera como un git log: lo más reciente arriba */
export const TRAYECTORIA = [
  { fecha: '2025-04', ref: 'HEAD', org: 'Independiente', rol: 'ingeniería de sistemas y open source' },
  { fecha: '2021-06', org: '2AL Sistemas Verdes', rol: 'tech lead y arquitecto · MyTreeRisk, GIS' },
  { fecha: '2019-12', org: 'Cathedral Software', rol: 'backend sénior · datos, Spark, Kubernetes' },
  { fecha: '2014-11', org: 'TTSS', rol: 'analista de sistemas · big data, ETL' },
  { fecha: '2010-08', org: 'Gestión Experta', rol: 'SaaS y alta disponibilidad' },
  { fecha: '2007-02', org: 'Irongate', rol: 'responsable de desarrollo · Linux empotrado' },
  { fecha: '2004-08', org: 'Inversiones Anlas', rol: 'sistemas y desarrollo · C# en Mono' },
  { fecha: '2002-04', org: 'Genasys II', rol: 'consultor Unix · clusters HA, geolocalización' },
  { fecha: '2001-09', ref: 'root', org: 'Andago', rol: 'administrador GNU/Linux' },
]
