import type { Metadata } from 'next'
import { SitePage } from '../site-page'

export const metadata: Metadata = { title: 'Datenschutz' }

/*
 * Sources, all read 2026-12-04: Vercel privacy policy (effective 2026-06-01) and DPA
 * (effective 2026-03-31); Vercel runtime-logs docs; the DPF list entries for Vercel Inc.
 * and Google LLC (both active); Google's contracting-entity page (2026-11-24) and
 * Cloud Data Processing Addendum; § 25 TDDDG; BayLDA's imprint for its address.
 * Researched working text, not legal advice.
 */
export default function DatenschutzPage() {
  return (
    <SitePage>
      <h1>Datenschutz</h1>
      <p>
        Hier steht, welche Daten anfallen, wenn du diese Seite besuchst oder uns schreibst. Und was
        mit ihnen passiert.
      </p>

      <h2>Wer ist verantwortlich?</h2>
      <address>
        John Geisler, WerkFlow
        <br />
        Ludwigstraße 38, 90763 Fürth
        <br />
        E-Mail: <a href="mailto:kontakt@werk-flow.app">kontakt@werk-flow.app</a>
      </address>

      <h2>Das Wichtigste</h2>
      <ul>
        <li>Diese Seite setzt keine Cookies.</li>
        <li>Sie speichert nichts auf deinem Gerät.</li>
        <li>Sie nutzt keine Statistik und keine Werbung.</li>
        <li>Sie lädt keine Schriften oder Programme von fremden Servern.</li>
        <li>Es gibt kein Formular.</li>
      </ul>

      <h2>Wenn du die Seite aufrufst</h2>
      <p>
        Die Seite liegt bei Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA. Wenn du sie
        aufrufst, schickt dein Browser technische Daten an die Server von Vercel. Das sind: deine
        IP-Adresse, Datum und Uhrzeit, die aufgerufene Adresse, die Antwort des Servers und Angaben
        zu deinem Browser und Gerät. Vercel schreibt diese Daten in Protokolle.
      </p>
      <p>
        Ohne diese Daten kann die Seite nicht geladen werden. Mit den Protokollen erkennt man
        Fehler und Angriffe. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes
        Interesse ist, die Seite sicher und zuverlässig anzubieten.
      </p>
      <p>
        Vercel verarbeitet die Daten in unserem Auftrag. Einen Teil nutzt Vercel auch selbst, um
        seinen Dienst zu betreiben und zu schützen. Dafür ist Vercel selbst verantwortlich. Wir
        sehen die Protokolle in unserem Konto nur für kurze Zeit, höchstens einen Tag. Wie lange
        Vercel sie selbst aufhebt, nennt Vercel nicht genau. Laut Vercel nur so lange wie nötig.
      </p>
      <p>
        Vercel verarbeitet Daten auch in den USA. Vercel ist nach dem EU-US Data Privacy Framework
        zertifiziert. Dafür gibt es einen Beschluss der EU-Kommission nach Art. 45 DSGVO. Zusätzlich
        gelten EU-Standardvertragsklauseln nach Art. 46 Abs. 2 lit. c DSGVO. Mehr steht in der{' '}
        <a href="https://vercel.com/legal/privacy-policy">Datenschutzerklärung von Vercel</a>.
      </p>

      <h2>Wenn du uns eine E-Mail schreibst</h2>
      <p>
        Dann bekommen wir deine E-Mail-Adresse, deinen Namen, wenn du ihn nennst, und was du
        schreibst. Wir nutzen das nur, um dir zu antworten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b
        DSGVO, wenn es um einen Vertrag mit uns geht oder um einen, den du schließen willst. Sonst
        ist es Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse ist, Anfragen zu beantworten.
      </p>
      <p>
        Unsere E-Mails laufen über Google Workspace. Anbieter ist Google Cloud EMEA Limited, 70 Sir
        John Rogerson’s Quay, Dublin 2, Irland. Google verarbeitet die E-Mails in unserem Auftrag.
        Daten können auch in die USA gehen. Google LLC ist nach dem EU-US Data Privacy Framework
        zertifiziert. Zusätzlich gelten EU-Standardvertragsklauseln.
      </p>
      <p>
        Wir löschen deine E-Mail, wenn deine Frage erledigt ist. Manche E-Mails müssen wir nach dem
        Gesetz länger aufheben, zum Beispiel Geschäftsbriefe nach § 147 Abgabenordnung. Dann löschen
        wir sie nach Ablauf dieser Frist.
      </p>

      <h2>Deine Rechte</h2>
      <p>Du hast das Recht auf:</p>
      <ul>
        <li>Auskunft über deine Daten (Art. 15 DSGVO)</li>
        <li>Berichtigung (Art. 16 DSGVO)</li>
        <li>Löschung (Art. 17 DSGVO)</li>
        <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
        <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
        <li>
          Widerspruch gegen eine Verarbeitung nach Art. 6 Abs. 1 lit. f DSGVO (Art. 21 DSGVO)
        </li>
      </ul>
      <p>
        Schreib uns dafür an <a href="mailto:kontakt@werk-flow.app">kontakt@werk-flow.app</a>.
      </p>
      <p>
        Du kannst dich auch bei einer Aufsichtsbehörde beschweren. Für uns zuständig ist das
        Bayerische Landesamt für Datenschutzaufsicht, Promenade 18, 91522 Ansbach,
        poststelle@lda.bayern.de.
      </p>

      <h2>Musst du Daten angeben?</h2>
      <p>
        Nein. Ohne die technischen Daten kann dein Browser die Seite aber nicht laden. Wir treffen
        keine automatischen Entscheidungen über dich.
      </p>

      <p>Stand: Dezember 2026</p>
    </SitePage>
  )
}
