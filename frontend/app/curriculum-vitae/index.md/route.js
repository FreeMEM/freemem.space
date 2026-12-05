import { cvMarkdown } from '@/lib/cv'
import { cabeceraMarkdown } from '@/lib/markdown'
import { SITE_URL } from '@/lib/wordpress'

export function GET() {
  return new Response(cvMarkdown(SITE_URL), { headers: cabeceraMarkdown })
}
