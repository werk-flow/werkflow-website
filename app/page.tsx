import { SitePage } from './site-page'

export default function HomePage() {
  return (
    <SitePage>
      <h1>WerkFlow</h1>
      <p>
        WerkFlow ist eine Software für Betriebe aus Sanitär, Heizung und Klima. Sie bringt
        Aufträge, Einsatzplanung, Zeiterfassung, Material und Lager an einen Ort.
      </p>
      <p>WerkFlow ist noch in Entwicklung. Ein erster Betrieb nutzt die Software schon im Pilotbetrieb.</p>
      <h2>Kontakt</h2>
      <p>
        <a href="mailto:kontakt@werk-flow.app">kontakt@werk-flow.app</a>
      </p>
    </SitePage>
  )
}
