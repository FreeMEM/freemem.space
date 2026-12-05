import { Fira_Code, Inter } from 'next/font/google'
import Cabecera from '@/components/Cabecera'
import Pie from '@/components/Pie'
import Analitica from '@/components/Analitica'
import { getCategorias, getSitio, SITE_URL } from '@/lib/wordpress'
import './globals.css'

// Monoespaciada para todo lo que es «de terminal»; Inter para leer de corrido
const fira = Fira_Code({ subsets: ['latin'], display: 'swap', variable: '--font-fira' })
const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' })

export async function generateMetadata() {
  const sitio = await getSitio()
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: sitio.nombre, template: `%s | ${sitio.nombre}` },
    description: sitio.descripcion,
    alternates: { types: { 'application/rss+xml': `${SITE_URL}/feed/` } },
    twitter: { card: 'summary_large_image' },
    openGraph: { siteName: sitio.nombre, locale: 'es_ES', type: 'website' },
  }
}

// Las páginas se generan al pedirlas (la API no está a mano al construir la
// imagen); lo que se cachea son las respuestas de WordPress, etiquetadas «wp».
export const dynamic = 'force-dynamic'

export const viewport = {
  themeColor: '#0e0e0e',
  colorScheme: 'dark',
}

export default async function RootLayout({ children }) {
  const [sitio, categorias] = await Promise.all([getSitio(), getCategorias()])
  return (
    <html lang="es" className={`${fira.variable} ${inter.variable}`}>
      <body>
        <a className="saltar" href="#contenido">Saltar al contenido</a>
        <Cabecera />
        <main id="contenido">{children}</main>
        <Pie sitio={sitio} categorias={categorias} />
        <Analitica />
      </body>
    </html>
  )
}
