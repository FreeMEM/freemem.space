import Link from 'next/link'
import { textoPlano } from '@/lib/contenido'
import { CORREO, ENLACES } from '@/lib/portfolio'
import EnlaceCookies from './EnlaceCookies'

export default function Pie({ sitio, categorias }) {
  return (
    <footer id="contacto" className="pie">
      <div>
        <h2 className="orden">contacto</h2>
        <ul>
          <li><a href={`mailto:${CORREO}`}>{CORREO}</a></li>
          <li><a href={ENLACES.github}>github.com/FreeMEM</a></li>
          {ENLACES.linkedin && <li><a href={ENLACES.linkedin}>LinkedIn</a></li>}
          <li><a href="/feed/">/feed/ · RSS</a></li>
          <li><a href="/llms.txt">/llms.txt · para modelos</a></li>
        </ul>
      </div>
      <div>
        <h2 className="orden" translate="no">ls /category/</h2>
        <ul>
          {categorias.filter(c => c.slug !== 'portada').slice(0, 8).map(c => (
            <li key={c.id}>
              <Link href={`/category/${c.slug}/`}>{c.nombre}</Link>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h2 className="orden">el sitio</h2>
        <ul>
          <li><Link href="/la-bitacora-de-freemem/">Acerca de FreeMEM</Link></li>
          <li><Link href="/curriculum-vitae/">Currículum</Link></li>
          <li><Link href="/aviso-legal/">Aviso legal</Link></li>
          <li><Link href="/politica-de-privacidad/">Privacidad</Link></li>
          <li><Link href="/politica-de-cookies/">Cookies</Link></li>
          <li><EnlaceCookies /></li>
        </ul>
      </div>
      <p className="pie__firma">
        {textoPlano(sitio.descripcion)}. Next.js y WordPress headless, servido desde un contenedor de Proxmox.{' '}
        <a href="https://github.com/FreeMEM/freemem.space">Código de esta web</a>.
      </p>
    </footer>
  )
}
