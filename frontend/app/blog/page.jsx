import Listado from '@/components/Listado'
import { SITE_URL } from '@/lib/wordpress'

export const metadata = {
  title: 'Bitácora',
  description: 'Lo que voy construyendo, lo que se rompe por el camino y alguna opinión: Amiga, programación, sistemas y conocimiento libre, desde 2004.',
  alternates: { canonical: `${SITE_URL}/blog/` },
}

export default function Blog() {
  return (
    <Listado
      cabeza={
        <header className="cabeza-seccion">
          <p className="orden" translate="no">less /var/log/bitácora</p>
          <h1>La bitácora de FreeMEM</h1>
          <p>Lo que voy construyendo, lo que se rompe por el camino y alguna opinión. Desde 2004, con el archivo de tapiasbravo.com incluido.</p>
        </header>
      }
    />
  )
}
