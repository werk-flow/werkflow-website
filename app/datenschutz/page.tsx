import type { Metadata } from 'next'
import Link from 'next/link'
import { SitePage } from '../site-page'

export const metadata: Metadata = {
  title: 'Datenschutz',
  description: 'So nutzt WerkFlow deine Daten auf der Website, in der App und bei Anfragen.',
}

/*
 * Website sources, all read 2026-12-04: Vercel privacy policy (effective 2026-06-01) and DPA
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
        Hier steht, was mit deinen Daten passiert, wenn du diese Seite besuchst, uns schreibst
        oder die <a href="#app">WerkFlow-App</a> nutzt.
      </p>
      <p>
        <Link href="/konto-loeschen">WerkFlow-Konto löschen</Link>
      </p>

      <h2>Wer ist verantwortlich?</h2>
      <address>
        John Geisler, WerkFlow
        <br />
        Ludwigstraße 38, 90763 Fürth
        <br />
        E-Mail: <a href="mailto:kontakt@werk-flow.app">kontakt@werk-flow.app</a>
      </address>

      <h2>Das Wichtigste zur Website</h2>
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

      <h2 id="app">Die WerkFlow-App im Browser und auf dem Handy</h2>
      <p>
        John Geisler, WerkFlow, ist für dein Konto, deine Fragen an uns und die Sicherheit der
        App verantwortlich. Du erreichst uns unter{' '}
        <a href="mailto:kontakt@werk-flow.app">kontakt@werk-flow.app</a>.
      </p>
      <p>
        Dein Betrieb ist für die Daten zu deiner Arbeit verantwortlich. Er legt fest, wer deine
        Zeiten, Aufträge und Arbeitsnachweise sehen darf und wie lange er sie braucht. Wir
        verarbeiten diese Daten in seinem Auftrag. Frag deinen Betrieb, auf welcher Rechtsgrundlage
        er sie nutzt und wie du deine Rechte ausübst.
      </p>
      <p>
        Wenn du die App bei Google Play lädst, verarbeitet Google Daten zum Download in eigener
        Verantwortung. Mehr dazu steht in der{' '}
        <a href="https://policies.google.com/privacy?hl=de">Datenschutzerklärung von Google</a>.
      </p>

      <h3>Wenn du dich anmeldest</h3>
      <p>
        Beim Anlegen deines Kontos im Browser gibst du deinen Vor- und Nachnamen an.
        Zum Anmelden brauchst du deine E-Mail-Adresse und dein Passwort. Die App schickt beides
        an unseren Anmeldedienst Supabase. Er speichert nur einen Wert, mit dem er dein Passwort
        prüfen kann. WerkFlow prüft, wer du bist und zu welchem Betrieb du gehörst.
        Die App lädt dazu deinen Namen, die
        Kennung deines Kontos und deine Rolle im Betrieb.
      </p>
      <p>
        Hast du selbst einen Vertrag mit uns, brauchen wir diese Daten, um ihn zu erfüllen
        (Art. 6 Abs. 1 Buchst. b DSGVO). Nutzt du WerkFlow als Mitarbeiter, schützen wir damit
        dein Konto und geben nur berechtigten Personen Zugang. Das ist unser berechtigtes
        Interesse nach Art. 6 Abs. 1 Buchst. f DSGVO.
      </p>

      <h3>Wenn du arbeitest</h3>
      <p>
        Unter „Heute“ lädt die Handy-App deine Einsätze für den Tag. Dazu können die Adresse,
        Namen und Telefonnummern der Ansprechpersonen gehören. Auch Hinweise, wie du ins Gebäude
        kommst, können dabei sein. Tippst du auf „Route“, gibt WerkFlow die Adresse an die
        Karten-App weiter. Bei „Anrufen“ öffnet WerkFlow die Nummer in der Telefon-App.
      </p>
      <p>
        Die App erfasst, wann du einstempelst, die Tätigkeit wechselst, Pause machst und
        ausstempelst. Sie hält auch fest, was du machst, etwa die Fahrt zu einem Auftrag.
        Dein Betrieb bekommt diese Zeiten. Mit Netz siehst du unter „Mehr“ deine Zeiteinträge
        und dein Zeitkonto. Eine Korrektur kannst du im Browser oder auf dem Handy bei deinem
        Betrieb beantragen. Auf dem Handy gibst du dafür den Tag, die Uhrzeit und den Grund an.
      </p>
      <p>
        Im Arbeitsnachweis hältst du auf dem Handy fest, was du beim Einsatz gemacht hast.
        Du kannst eintragen, welches Material du verbraucht hast. Am Ende meldest du, ob alles
        erledigt ist, etwas offen ist oder der Einsatz nicht möglich war. Diese Angaben gehen
        an deinen Betrieb. Suchst du im Katalog nach Material, sendet die App deinen Suchbegriff
        an den Server.
      </p>
      <p>
        Fügst du ein Foto hinzu, speichert WerkFlow es mit dem Dateinamen beim Auftrag.
        Wer den Nachweis auf deinem Handy prüft, kann dazu eine Antwort geben. Wir speichern
        die Antwort, den Namen der Person und wie sie zum Kunden steht. Dazu können ein Grund
        und die Unterschrift der Person kommen. Die Person kann auch ihre Rolle angeben.
      </p>
      <p>
        Im Browser kann dein Betrieb auch Urlaub, Krankmeldungen und Unterlagen zu deiner
        Arbeit verwalten. Wer diese Daten sehen darf, hängt von der Rolle im Betrieb und
        der Art der Unterlage ab.
      </p>

      <h3>Was bleibt im Browser?</h3>
      <p>
        Die App nutzt Cookies für deine Anmeldung und die Wahl deines Betriebs. Damit du ohne
        Netz arbeiten kannst, speichert sie den Tagesplan im Browser. Beim Abmelden versucht
        sie, den Plan zu löschen. Noch nicht gesendete Zeiten und Entwürfe können bis zum Versand
        oder Löschen im Browser bleiben. Fehlt dir der Zugriff, kann der Server einen Entwurf
        ablehnen. Nach sieben Tagen löscht ihn die App beim nächsten Aufruf.
      </p>

      <h3>Was bleibt auf deinem Handy?</h3>
      <p>
        Die App speichert deine Anmeldung und die Einsätze für heute verschlüsselt. So kannst
        du auch ohne Netz weiterarbeiten. Dein Passwort speichert die App dafür nicht.
        Ab Mitternacht deutscher Zeit zeigt sie den alten Tagesplan nicht mehr an. Beim
        nächsten Laden löscht sie ihn.
      </p>
      <p>
        Zu deinen Aufträgen speichert die App auch Anweisungen, Kontakte und Materialmengen
        verschlüsselt auf dem Handy. Von den Unterlagen merkt sie sich die Namen und Kennungen.
        Die Dateien öffnest du im Browser. Läuft die Uhr für einen Auftrag noch, können seine
        Daten auch nach Mitternacht verfügbar sein. Verweigert der Server den Zugriff, entfernt
        die App den Auftrag aus dem Tagesplan. Die Kennung des Auftrags kann bis Mitternacht
        deutscher Zeit auf dem Handy bleiben.
      </p>
      <p>
        Die App merkt sich deine zuletzt genutzten Artikel ohne Angaben zum Lieferanten.
        Beim Abmelden löscht die App die Anmeldung und den Tagesplan auf dem Handy.
        Sie löscht auch die Liste der Artikel und die Auftragsdaten für die Arbeit ohne Netz. Schlägt
        das fehl, versucht sie es beim nächsten Öffnen erneut. Ist der Speicher beschädigt,
        können Daten auf dem Handy bleiben. Ohne Netz kann die Anmeldung auf dem Server weiter
        bestehen.
      </p>
      <p>
        Noch nicht gesendete Zeiten bleiben auch nach dem Abmelden verschlüsselt auf dem Handy.
        Der letzte Stand der Stempeluhr bleibt dann bei diesen Zeiten. Ohne offene Zeiten
        löscht die App diesen Stand beim Abmelden. Zum Senden öffne die App mit Netz.
        Melde dich mit demselben Konto an und wähle den Betrieb, für den du die Zeit erfasst hast.
        Die Zeit bleibt in der Warteschlange, bis der Server sie bestätigt oder du sie dort löschst.
      </p>
      <p>
        Die Handy-App legt eine Kopie deiner Einsatzfotos in ihrem eigenen Ordner ab.
        Auch nach dem Abmelden können noch nicht gesendete Fotos dort liegen.
        Hat der Server das Foto beim Auftrag gespeichert, löscht die App ihre Kopie beim Aufräumen.
        Ein Original in deiner Fotogalerie bleibt erhalten.
      </p>
      <p>
        Die App speichert den Text deines Arbeitsnachweises verschlüsselt auf dem Handy.
        Sie löscht den Entwurf, wenn der Server ihn annimmt. Fehlen dir die Rechte, kann
        der Server den Entwurf ablehnen. Nach sieben Tagen löscht ihn die App beim nächsten
        Aufräumen.
        Die App speichert die Antwort samt Unterschrift getrennt und verschlüsselt.
        Bestätigt der Server die Antwort, löscht die App diese Kopie. Erkennt die App, dass
        du keinen Zugriff mehr hast, gilt auch für die Antwort die Frist von sieben Tagen.
      </p>
      <p>
        Auch nach dem Abmelden können noch Einträge auf den Versand warten. Dazu gehören
        Arbeitsnachweise, Antworten dazu, Buchungen von Material und Angaben zum Ende des
        Einsatzes. Hast du keinen Zugriff mehr auf den Betrieb, kannst du die offenen Einträge
        und Fotos nicht mehr senden. Kläre mit dem Büro dieses Betriebs, was noch fehlt.
      </p>

      <h3>Standort und technische Daten</h3>
      <p>
        Die Handy-App ruft deinen Standort nicht über GPS ab. Die Adresse im Auftrag kommt
        von deinem Betrieb. Aus deiner IP-Adresse kann Vercel auf eine Stadt schließen.
        Das kann eine andere Stadt sein als die, in der du gerade arbeitest.
      </p>
      <p>
        Vor dem Versand entfernt die Handy-App den Aufnahmeort aus den Bilddaten von
        Einsatzfotos. Lädst du ein Foto im Browser hoch, kann der Aufnahmeort in der Datei bleiben.
      </p>
      <p>
        Die Handy-App sendet deine Anmeldung und deine Zeiten über verschlüsselte Verbindungen.
        Bei Anfragen an den Server fallen deine IP-Adresse, der Zeitpunkt, die aufgerufene
        Adresse und der Status der Antwort an. Die Handy-App meldet auch das System deines
        Handys und die genaue Version der App mit ihrer internen Nummer.
        So kann der Server prüfen, ob du ein Update brauchst.
        Bei Fehlern halten wir fest, was schiefging. Wir nutzen diese Daten, um den Dienst zu
        schützen und Fehler zu finden. Das ist unser berechtigtes Interesse nach Art. 6 Abs. 1
        Buchst. f DSGVO.
      </p>
      <p>
        Supabase speichert Protokolle zu Anfragen an die Schnittstelle und zur Datenbank
        sieben Tage. Wie lange Vercel die Protokolle der App speichert, hängt vom gebuchten
        Tarif und den Zusatzdiensten ab.
      </p>
      <p>
        Lehnt der Server einen Eintrag ab, können der Admin und das Büro einen Hinweis sehen.
        Er zeigt, wer ihn wann senden wollte und woran es lag. Der Text des Eintrags steht
        nicht darin. Wir löschen den Hinweis 90 Tage nach der Klärung oder früher, wenn du
        dein Konto löschst.
      </p>

      <h3>Wer hilft uns beim Betrieb der App?</h3>
      <ul>
        <li>
          Supabase übernimmt die Anmeldung und speichert die Daten in einer Datenbank in
          Frankfurt am Main. Dein Profilbild liegt bei Supabase. Wer den Link hat, kann es sehen.
        </li>
        <li>Vercel führt die Serverfunktionen der App in Frankfurt am Main aus.</li>
        <li>
          Die Handy-App fragt bei Expo (USA) nach Updates. Dabei erhält Expo deine IP-Adresse
          und eine zufällige Kennung, die die App auf deinem Handy speichert.
          Die App meldet, ob du Android oder iOS nutzt. Sie nennt ihre Laufzeitversion und
          den Kanal für Updates. So kann Expo das passende Update finden. Die App meldet auch,
          in welcher Umgebung sie läuft und welche Versionen der Schnittstelle und des Protokolls
          sie nutzt. Sie gibt an, welche Datenformate sie lesen kann und wie Expo Fehler melden
          soll. Je nach Anfrage sendet sie Kennungen für das aktuelle, das mitgelieferte oder
          das angefragte Update. Auch Kennungen fehlgeschlagener Updates und eine Meldung zum
          letzten Absturz können dabei sein. Expo kann der App weitere Angaben vorgeben, die
          sie bei der nächsten Anfrage zurücksendet.
        </li>
        <li>Cloudflare speichert die Dateien zu deinen Aufträgen in der EU.</li>
        <li>
          Resend verschickt Einladungen, Bestätigungscodes und E-Mails mit Dokumenten aus der
          App. Resend verarbeitet die Daten in den USA. Die{' '}
          <a href="https://resend.com/legal/dpa">Datenschutzbedingungen von Resend</a> sehen
          dafür EU-Standardvertragsklauseln vor. Eine Kopie kannst du bei uns anfragen.
        </li>
        <li>Wenn du uns schreibst, läuft die E-Mail über Google Workspace.</li>
        <li>Für die Abrechnung von WerkFlow-Abos nutzen wir Stripe.</li>
        <li>
          Ist die Nutzungsstatistik für deinen Betrieb aktiv, zählt PostHog in der EU, wie
          oft ihr bestimmte Schritte ausführt. Wir senden dafür die Kennung des Betriebs,
          den Ablauf und den Schritt. Dein Name und deine persönliche Kennung gehen nicht mit.
        </li>
        <li>
          Nutzt du im Browser WerkFlow KI, verarbeitet Anthropic deine Nachrichten, um dir
          zu antworten. Dazu können auch Daten aus Aufträgen und Dateien gehören.
          WerkFlow löscht die einzelnen Chatbeiträge nach zwölf Monaten. Deine persönliche
          Notiz für die KI kann länger bleiben, solange du Mitglied im Betrieb bist.
          Bei der Löschung deines Kontos wird auch diese Notiz gelöscht.
        </li>
      </ul>

      <h3>Wenn du ein WerkFlow-Abo abschließt</h3>
      <p>
        Für die Rechnung nutzen wir Name, Anschrift und E-Mail-Adresse des Käufers.
        Dazu kann die Umsatzsteuer-ID kommen. Schließt du den Vertrag selbst, ist die
        Grundlage Art. 6 Abs. 1 Buchst. b DSGVO. Wir müssen Rechnungen für die Steuer
        aufheben (Art. 6 Abs. 1 Buchst. c DSGVO, § 14b UStG). Das Gesetz sieht in der Regel
        acht Jahre vor. WerkFlow setzt eine längere Frist von zehn Jahren ab Ende des
        Rechnungsjahres an. Das Löschen des Kontos oder
        des Betriebs löscht diese Rechnungen nicht.
      </p>

      <h3>Wenn du im Browser ein Problem meldest</h3>
      <p>
        Damit wir den Fehler finden, bekommen wir deinen Text und Angaben zu deinem Gerät,
        deinem Browser und den letzten Schritten in der App. Du kannst ein Bildschirmfoto
        und Dateien mitschicken. Für die Bearbeitung gelten dieselben Rechtsgrundlagen wie
        für deine Anfragen per E-Mail.
      </p>
      <p>
        Wir entfernen die Originale aus der Meldung 90 Tage nach Abschluss, spätestens
        zwölf Monate nach dem Versand. Eine Kopie, aus der wir sensible Angaben herausfiltern,
        und den Verlauf löschen wir 24 Monate nach Abschluss.
      </p>

      <h3>Wie lange bleiben die Daten?</h3>
      <p>
        Deine Kontodaten brauchen wir, solange dein Konto besteht. Beendet dein Betrieb deinen
        Zugang, bleibt dein Konto zunächst bestehen. Du kannst die Löschung auch ohne Anmeldung
        per E-Mail anfragen. Hier erfährst du, wie du dein{' '}
        <Link href="/konto-loeschen">WerkFlow-Konto löschen</Link> kannst.
      </p>
      <p>
        Wir löschen deinen Login mit der E-Mail-Adresse, dein Profilbild und deine Einstellungen.
        Auch deine Chats mit WerkFlow KI und deine Problemmeldungen löschen wir. Solange eine
        Personalakte auf dich verweist, bleiben dein Name und ein Wert zum Abgleich deiner
        E-Mail-Adresse gespeichert.
      </p>
      <p>
        Sicherungskopien der Datenbank bleiben bis zum Ende ihrer Frist von sieben Tagen
        erhalten. Dateien aus Chats und Problemmeldungen löschen wir getrennt. Das ist acht
        Tage nach dem Entfernen aus der App vorgesehen. Schlägt es fehl, versuchen wir es
        später erneut.
      </p>
      <p>
        Dein Betrieb behält seine Unterlagen und die Änderungen daran. Dazu gehören etwa
        Arbeitszeiten, Arbeitsnachweise, Fotos und Rechnungen. Für bestimmte Nachweise zur
        Arbeitszeit gelten mindestens zwei Jahre (§ 16 Abs. 2 ArbZG). Dein Betrieb erklärt
        dir, wie lange er welche Unterlagen braucht.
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

      <h2>Musst du beim Besuch der Website Daten angeben?</h2>
      <p>
        Nein. Ohne die technischen Daten kann dein Browser die Seite aber nicht laden. Wir treffen
        keine automatischen Entscheidungen über dich.
      </p>

      <p>Stand: Dezember 2026</p>
    </SitePage>
  )
}
