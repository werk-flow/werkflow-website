import type { Metadata } from 'next'
import { SitePage } from '../site-page'

export const metadata: Metadata = {
  title: 'Konto löschen',
  description: 'So kannst du dein WerkFlow-Konto und die Daten dazu löschen lassen. Das geht auch ohne Anmeldung.',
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

      <h2>Mit Anmeldung</h2>
      <p>
        Prüfe zuerst, ob auf deinem Handy noch Zeiten oder Arbeitsnachweise auf den Versand warten.
        Kläre fehlende Einträge mit deinem Betrieb. Nach dem Löschen kannst du sie mit diesem Konto
        nicht mehr senden.
      </p>
      <p>
        In der Handy-App findest du diese Anleitung unter „Mehr“, „Profil“ und „Datenschutz“.
        Wähle dort „WerkFlow-Konto löschen“. Dein Konto löschst du im Browser.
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
          Wähle auf der <a href="https://app.werk-flow.app/onboarding/start">Startseite zur Einrichtung</a>{' '}
          „Konto löschen“. Bestätige mit „Konto löschen“. Das lässt sich nicht rückgängig machen.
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
        Dann endet dieses Abo, bevor wir dein Konto löschen. Den gezahlten Betrag bekommst du
        in diesem Fall nicht zurück.
      </p>

      <h2>Was wird gelöscht?</h2>
      <p>
        Wir löschen deinen Login mit der E-Mail-Adresse, dein Profilbild und deine persönlichen
        Einstellungen. Auch deine Chats mit WerkFlow KI und deine Problemmeldungen löschen wir.
        Wir entfernen deine Anfragen zum Beitritt und zur Löschung sowie Hinweise auf abgelehnte
        Übertragungen. Das kann in mehreren Schritten passieren. Wenn du später zurückkommst,
        musst du dich neu registrieren.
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
        länger sein. Für Rechnungen mit einer Löschsperre von zehn Jahren zählt WerkFlow ab dem
        Ende des Jahres, aus dem die Rechnung stammt. Dein Betrieb sagt dir, welche Frist für deine
        Unterlagen gilt.
      </p>
      <p>
        Solange eine Personalakte auf dich verweist, bleiben dein Name und ein Prüfwert deiner
        E-Mail-Adresse gespeichert. Am Namen erkennt der Betrieb, welche Einträge zu dir gehören.
        Fällt die letzte dieser Personalakten weg, prüft WerkFlow, ob es auch diese Daten löschen kann.
      </p>
      <p>
        Sicherungskopien der Datenbank bleiben bis zum Ende ihrer Frist von sieben Tagen erhalten.
        Die Löschung deines Kontos löscht keine Zeiten, die noch auf deinem Handy auf den Versand
        warten. Bei Fragen erreichst du uns unter{' '}
        <a href="mailto:kontakt@werk-flow.app">kontakt@werk-flow.app</a>.
      </p>
    </SitePage>
  )
}
