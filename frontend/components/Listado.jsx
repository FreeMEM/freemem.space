import { notFound } from 'next/navigation'
import Lateral from './Lateral'
import Registro from './Registro'
import Paginas from './Paginas'
import { getCategorias, getEntradas, getSitio } from '@/lib/wordpress'

/**
 * La bitácora (/blog/), categorías, etiquetas y búsqueda comparten esta vista.
 */
export default async function Listado({ pagina = 1, base = '/blog/', filtro = {}, cabeza = null, actual }) {
  if (!Number.isInteger(pagina) || pagina < 1) notFound()
  const [{ entradas, paginas }, categorias, sitio] = await Promise.all([getEntradas({ pagina, ...filtro }), getCategorias(), getSitio()])
  if (pagina > 1 && !entradas.length) notFound()

  return (
    <div className="lienzo">
      <Lateral sitio={sitio} categorias={categorias} actual={actual} />
      <div className="lienzo__principal">
        {cabeza}
        {entradas.length ? (
          <Registro entradas={entradas} />
        ) : (
          <p className="vacio">No hay entradas que coincidan. Prueba con otras palabras o mira los temas de la izquierda.</p>
        )}
        <Paginas base={base} pagina={pagina} paginas={paginas} />
      </div>
    </div>
  )
}
