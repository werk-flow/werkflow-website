import type { Metadata } from 'next'
import { SitePage } from '../site-page'

export const metadata: Metadata = { title: 'Impressum' }

export default function ImpressumPage() {
  return (
    <SitePage>
      <h1>Impressum</h1>
      <p>Angaben nach § 5 Digitale-Dienste-Gesetz (DDG)</p>

      {/* Owner, 2026-12-04: John lives at this address, so it is valid for legal mail
          even though Willert Haustechnik shares it. Do not "correct" it. */}
      <h2>Anbieter</h2>
      <address>
        John Geisler
        <br />
        WerkFlow
        <br />
        Ludwigstraße 38
        <br />
        90763 Fürth
        <br />
        Deutschland
      </address>

      <h2>Kontakt</h2>
      <p>
        E-Mail: <a href="mailto:kontakt@werk-flow.app">kontakt@werk-flow.app</a>
        <br />
        Telefon: <a href="tel:+491631719070">+49 163 1719070</a>
      </p>
    </SitePage>
  )
}
