export const dynamic = 'force-dynamic'

import { getTodas, SITE_URL } from '@/lib/wordpress'
import { ACTUALIZADO } from '@/lib/cv'

export default async function sitemap() {
  const [entradas, paginas] = await Promise.all([getTodas('posts'), getTodas('pages')])
  return [
    { url: `${SITE_URL}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/curriculum-vitae/`, lastModified: ACTUALIZADO, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE_URL}/blog/`, changeFrequency: 'weekly', priority: 0.9 },
    ...[...entradas, ...paginas.filter(p => p.slug !== 'curriculum-vitae')].map(p => ({ url: `${SITE_URL}/${p.slug}/`, lastModified: p.modified })),
  ]
}
