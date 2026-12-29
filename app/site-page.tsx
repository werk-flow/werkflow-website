import Link from 'next/link'
import type { ReactNode } from 'react'

/** Frame for the plain public pages: one column, links to the legal pages at the end. */
export function SitePage({ children }: { children: ReactNode }) {
  return (
    <div className="site">
      <main>{children}</main>
      <footer>
        <nav aria-label="Rechtliches">
          <Link href="/">Start</Link>
          <Link href="/impressum">Impressum</Link>
          <Link href="/datenschutz">Datenschutz</Link>
          <Link href="/konto-loeschen">Konto löschen</Link>
        </nav>
      </footer>
    </div>
  )
}
