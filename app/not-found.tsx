import Link from 'next/link'
import { SitePage } from './site-page'

export default function NotFound() {
  return (
    <SitePage>
      <h1>Diese Seite gibt es nicht</h1>
      <p>
        <Link href="/">Zur Startseite</Link>
      </p>
    </SitePage>
  )
}
