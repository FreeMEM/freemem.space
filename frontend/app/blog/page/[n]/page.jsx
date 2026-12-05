import { permanentRedirect } from 'next/navigation'
import Listado from '@/components/Listado'

export async function generateMetadata({ params }) {
  const { n } = await params
  return { title: `Bitácora · página ${n}` }
}

export default async function BlogPagina({ params }) {
  const { n } = await params
  if (n === '1') permanentRedirect('/blog/')
  return <Listado pagina={Number(n)} />
}
