import Escritorios from './Escritorios'

/** La barra de arriba, como la de un escritorio de mosaico */
export default function Cabecera() {
  return (
    <header className="barra">
      <Escritorios />
      <form className="busqueda" action="/buscar/" role="search">
        <label htmlFor="buscar-barra">grep</label>
        <input id="buscar-barra" type="search" name="q" placeholder="buscar en la bitácora" />
      </form>
    </header>
  )
}
