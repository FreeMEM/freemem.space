import { getSitio, getTodasCompletas, SITE_URL } from '@/lib/wordpress'
import { cvMarkdown } from '@/lib/cv'
import { aMarkdown, cabeceraMarkdown } from '@/lib/markdown'
import { textoPlano } from '@/lib/contenido'

/** Todo el blog en un solo Markdown, de lo más nuevo a lo más antiguo */
export async function GET() {
  const [sitio, entradas, paginas] = await Promise.all([getSitio(), getTodasCompletas('posts'), getTodasCompletas('pages')])
  // El currículum ya no sale de WordPress: va el de lib/cv.js en lugar de la página vieja
  const otras = paginas.filter(p => p.slug !== 'curriculum-vitae')
  const partes = [`# ${sitio.nombre}\n\n> ${textoPlano(sitio.descripcion)}\n`, cvMarkdown(SITE_URL), ...otras.map(aMarkdown), ...entradas.map(aMarkdown)]
  return new Response(partes.join('\n---\n\n'), { headers: cabeceraMarkdown })
}
