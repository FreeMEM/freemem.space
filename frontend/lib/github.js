/**
 * Datos vivos de GitHub para la portada. Solo en el servidor.
 *
 * Con GITHUB_TOKEN (un token sin permisos basta: los datos son públicos) se usa la
 * API GraphQL. Sin él, el calendario público de contribuciones, que es HTML: si
 * GitHub lo cambia, el panel desaparece en vez de romper la portada.
 */

const USUARIO = 'FreeMEM'
const TOKEN = process.env.GITHUB_TOKEN
const UN_DIA = 86400
const SEIS_HORAS = 21600

const cabeceras = { 'User-Agent': 'freemem.space', Accept: 'application/vnd.github+json' }

/** Agrupa los días (fecha → n) en semanas que empiezan en domingo, como GitHub */
function porSemanas(dias) {
  const semanas = []
  for (const { fecha, n } of dias.sort((a, b) => a.fecha.localeCompare(b.fecha))) {
    const domingo = new Date(`${fecha}T00:00:00Z`).getUTCDay() === 0
    if (domingo || !semanas.length) semanas.push({ inicio: fecha, n: 0 })
    semanas[semanas.length - 1].n += n
  }
  return semanas
}

async function diasGraphQL() {
  const query = `{ user(login: "${USUARIO}") { contributionsCollection { contributionCalendar { weeks { contributionDays { date contributionCount } } } } } }`
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { ...cabeceras, Authorization: `Bearer ${TOKEN}` },
    body: JSON.stringify({ query }),
    next: { revalidate: UN_DIA, tags: ['github'] },
  })
  if (!res.ok) throw new Error(`GraphQL ${res.status}`)
  const semanas = (await res.json()).data.user.contributionsCollection.contributionCalendar.weeks
  return semanas.flatMap(s => s.contributionDays.map(d => ({ fecha: d.date, n: d.contributionCount })))
}

async function diasCalendario() {
  const res = await fetch(`https://github.com/users/${USUARIO}/contributions`, {
    headers: { 'User-Agent': 'freemem.space' },
    next: { revalidate: UN_DIA, tags: ['github'] },
  })
  if (!res.ok) throw new Error(`calendario ${res.status}`)
  const html = await res.text()
  // Cada día es un <td id=… data-date=…>; su número va en un <tool-tip for=id>
  const fechas = new Map()
  for (const td of html.matchAll(/<td\b[^>]*>/g)) {
    const fecha = td[0].match(/data-date="(\d{4}-\d{2}-\d{2})"/)?.[1]
    const id = td[0].match(/\bid="([^"]+)"/)?.[1]
    if (fecha && id) fechas.set(id, fecha)
  }
  const dias = []
  for (const t of html.matchAll(/<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
    const fecha = fechas.get(t[1])
    if (!fecha) continue
    const n = Number(t[2].match(/^([\d,.]+)\s+contribution/)?.[1]?.replace(/[,.]/g, '') || 0)
    dias.push({ fecha, n })
  }
  if (dias.length < 300) throw new Error(`calendario con ${dias.length} días`)
  return dias
}

/** { total, semanas: [{ inicio, n }], pico: { inicio, n } } de los últimos 12 meses, o null */
export async function getContribuciones() {
  try {
    const dias = TOKEN ? await diasGraphQL() : await diasCalendario()
    const semanas = porSemanas(dias)
    const total = semanas.reduce((s, x) => s + x.n, 0)
    const pico = semanas.reduce((a, b) => (b.n > a.n ? b : a), semanas[0])
    return total ? { total, semanas, pico } : null
  } catch (error) {
    console.error(`GitHub contribuciones: ${error.message}`)
    return null
  }
}

/** Repos propios (no forks) con algún push este año, o null */
export async function getReposActivos(anio = new Date().getFullYear()) {
  try {
    const res = await fetch(`https://api.github.com/users/${USUARIO}/repos?per_page=100&sort=pushed&type=owner`, {
      headers: TOKEN ? { ...cabeceras, Authorization: `Bearer ${TOKEN}` } : cabeceras,
      next: { revalidate: SEIS_HORAS, tags: ['github'] },
    })
    if (!res.ok) throw new Error(`repos ${res.status}`)
    const repos = await res.json()
    return repos.filter(r => !r.fork && !r.private && r.pushed_at?.startsWith(String(anio))).length
  } catch (error) {
    console.error(`GitHub repos: ${error.message}`)
    return null
  }
}
