import type { Metadata } from 'next'
import { SitePage } from '../site-page'

export const metadata: Metadata = {
  title: 'Konto löschen',
  description: 'So fragst du die Löschung deines WerkFlow-Kontos an. Das geht auch ohne Anmeldung.',
}

export default function KontoLoeschenPage() {
  return (
    <SitePage>
      <h1>Dein WerkFlow-Konto löschen</h1>
      <p>
        Du kannst die Löschung deines Kontos und der Daten dazu auch ohne die WerkFlow-App anfragen.
      </p>

      <h2>Ohne Anmeldung</h2>
      <p>
        Schreib an{' '}
        <a href="mailto:kontakt@werk-flow.app?subject=WerkFlow-Konto%20l%C3%B6schen">
          kontakt@werk-flow.app
        </a>. Als Betreff reicht „WerkFlow-Konto löschen“. Nenne die E-Mail-Adresse deines Kontos.
        Gehörst du zu einem Betrieb, nenne auch seinen Namen. Schick uns kein Passwort und keinen
        Anmeldecode.
      </p>
      <p>
        Wir prüfen mit dir, ob das Konto dir gehört. Geht es um Daten aus deinem Betrieb, klären
        wir die Anfrage mit ihm. Du kannst dich auch melden, wenn es nur um einzelne Daten geht.
      </p>
      <p>
        Auf deinen Antrag nach der DSGVO antworten wir dir so schnell wie möglich, spätestens
        nach einem Monat. Bei vielen oder schwierigen Anträgen haben wir bis zu zwei Monate
        mehr Zeit. Dann sagen wir dir im ersten Monat, warum es länger dauert.
      </p>

      <h2>Mit Anmeldung</h2>
      <p>
        Prüfe zuerst, ob auf deinem Handy noch Einträge auf den Versand warten.
        Kläre fehlende Einträge mit deinem Betrieb. Nach dem Löschen kannst du sie mit diesem Konto
        nicht mehr senden.
      </p>
      <p>
        Öffne in der Handy-App „Mehr“ und dann „Profil“. Tippe auf „Konto löschen (im Browser)“.
        Damit öffnest du „Konto &amp; Sicherheit“ im Browser. Mach dort mit Schritt 2 weiter.
      </p>
      <ol>
        <li>
          Öffne in der WerkFlow-App im Browser die „Einstellungen“. Wähle{' '}
          <a href="https://app.werk-flow.app/einstellungen/konto-sicherheit#konto-loeschen">
            Konto &amp; Sicherheit
          </a>.
        </li>
        <li>
          Wähle unter „Konto löschen“ die Schaltfläche „Löschung anfragen“. Die Anfrage geht an
          den Admin deines Betriebs. Die Anfrage allein ändert deinen Zugang nicht. Mit „Anfrage
          zurückziehen“ nimmst du sie zurück.
        </li>
        <li>
          Der Admin muss deinen Zugang endgültig beenden. Eine Sperre reicht nicht. Auch eine
          geplante Rückkehr kann die Löschung verhindern. Arbeitest du für mehrere Betriebe, muss
          dein Zugang in jedem Betrieb enden.
        </li>
        <li>
          Melde dich noch einmal <a href="https://app.werk-flow.app/login">im Browser</a> an.
          Öffne die <a href="https://app.werk-flow.app/onboarding/start">Startseite zur Einrichtung</a>.
          Wähle „Konto löschen“. Bestätige mit „Konto löschen“. Das lässt sich nicht rückgängig machen.
        </li>
      </ol>
      <p>
        Hast du keinen Zugang zu einem Betrieb mehr und gehört dir keine Organisation?
        Dann beginne mit Schritt 4.
      </p>
      <p>
        Wartest du noch darauf, einem Betrieb beizutreten? Wähle bei „Wartet auf Freigabe“ erst
        „Anfrage zurückziehen“ und dann „Zurück“. Jetzt kannst du auf der Startseite „Konto
        löschen“ wählen. Fehlt die Schaltfläche, schreib uns an{' '}
        <a href="mailto:kontakt@werk-flow.app">kontakt@werk-flow.app</a>.
      </p>

      <h2>Du bist Admin?</h2>
      <p>
        Solange dir eine Organisation gehört, kannst du dein Konto nicht selbst löschen.
        Löschst du die ganze Organisation, gehen Daten für alle im Betrieb verloren.
        Wenn du nur dein Konto löschen willst, schreib uns an{' '}
        <a href="mailto:kontakt@werk-flow.app">kontakt@werk-flow.app</a>. In WerkFlow erreichst
        du uns im Browser auch über „Problem melden“.
      </p>

      <h2>Was passiert mit einem Abo?</h2>
      <p>
        Hast du schon ein WerkFlow-Abo bezahlt, aber noch keine Organisation angelegt?
        Dann endet dieses Abo, bevor wir dein Konto löschen. WerkFlow erstattet den Betrag
        dabei nicht automatisch.
      </p>

      <h2>Was wird gelöscht?</h2>
      <p>
        Wir löschen deinen Login mit der E-Mail-Adresse, dein Profilbild und deine persönlichen
        Einstellungen. Auch deine Chats mit WerkFlow KI und deine Problemmeldungen löschen wir.
        Wir entfernen deine Anfragen zum Beitritt und zur Löschung. Auch Hinweise auf Einträge,
        die der Server abgelehnt hat, löschen wir. Das kann in mehreren Schritten passieren.
        Wenn du später zurückkommst, musst du dich neu registrieren.
      </p>

      <h2>Was bleibt und warum?</h2>
      <p>
        Dein Betrieb behält seine Einträge. Dazu gehören Arbeitszeiten, Arbeitsnachweise mit Fotos
        und Unterschriften, Rechnungen und die Änderungen daran. Der Betrieb braucht sie etwa für
        die Lohnabrechnung und als Nachweis für das Finanzamt. Frühere Einladungen können weiter
        deine E-Mail-Adresse enthalten.
      </p>
      <p>
        Für bestimmte Nachweise zur Arbeitszeit gelten mindestens zwei Jahre (§ 16 Abs. 2 ArbZG).
        Für Buchungsbelege sind es in der Regel acht Jahre (§ 257 HGB). In WerkFlow kann die Frist
        länger sein. Dein Betrieb kann Rechnungen zehn Jahre lang vor dem Löschen schützen.
        Sie zählt ab dem Jahresende. Maßgeblich ist das Belegdatum in WerkFlow. Dein Betrieb sagt dir,
        welche Frist für deine Unterlagen gilt.
      </p>
      <p>
        Auch WerkFlow muss seine eigenen Rechnungen für die Steuer aufheben. Für Rechnungen zu
        WerkFlow-Abos setzt das System zehn Jahre ab Ende des Rechnungsjahres an. Die Angaben
        zum Käufer bleiben auch nach der Löschung des Kontos oder des Betriebs erhalten.
      </p>
      <p>
        Solange eine Personalakte auf dich verweist, bleiben dein Name und ein Wert zum Abgleich
        deiner E-Mail-Adresse gespeichert. Am Namen erkennt der Betrieb, welche Einträge zu dir gehören.
        Fällt die letzte dieser Personalakten weg, prüft WerkFlow, ob es auch diese Daten löschen kann.
      </p>
      <p>
        Sicherungskopien der Datenbank bleiben bis zum Ende ihrer Frist von sieben Tagen erhalten.
        Für Dateien aus Chats und Problemmeldungen ist die Löschung im Speicher acht Tage nach
        dem Entfernen aus der App vorgesehen. Schlägt sie fehl, versuchen wir es später erneut.
      </p>
      <p>
        Wenn du dein Konto löschst, können noch nicht gesendete Einträge und Fotos auf deinem
        Handy bleiben. Bei Fragen erreichst du uns unter{' '}
        <a href="mailto:kontakt@werk-flow.app">kontakt@werk-flow.app</a>.
      </p>
    </SitePage>
  )
}
