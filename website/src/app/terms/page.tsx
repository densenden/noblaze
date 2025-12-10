import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms of Service for NoBlaze - Read our terms and conditions.',
}

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      {/* Header */}
      <header className="border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#D4A853] to-[#E5B75F] flex items-center justify-center">
              <span className="text-[#0A0A0A] font-bold">N</span>
            </div>
            <span className="text-white font-semibold text-lg">NoBlaze</span>
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <h1 className="text-3xl sm:text-4xl font-bold mb-8">
          Allgemeine Geschaftsbedingungen / Terms of Service
        </h1>

        <div className="prose prose-invert prose-lg max-w-none">
          <p className="text-white/70 mb-8">
            Zuletzt aktualisiert / Last updated: December 2024
          </p>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 text-[#D4A853]">
              1. Geltungsbereich / Scope
            </h2>
            <p className="text-white/70 mb-4">
              Diese AGB gelten fur die Nutzung der NoBlaze-App und -Website, bereitgestellt von Studio Sen.
              Diese Bedingungen regeln das Verhaltnis zwischen Ihnen (dem Nutzer) und uns (dem Anbieter).
            </p>
            <p className="text-white/70">
              These Terms apply to the use of the NoBlaze app and website, provided by Studio Sen.
              These terms govern the relationship between you (the user) and us (the provider).
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 text-[#D4A853]">
              2. Leistungsbeschreibung / Service Description
            </h2>
            <p className="text-white/70 mb-4">
              NoBlaze ist eine App, die Tools und Techniken zur Unterstutzung bei der Reduzierung oder
              Beendigung des Cannabis-Konsums bietet, einschliesslich:
            </p>
            <ul className="list-disc list-inside text-white/70 mb-4 space-y-2">
              <li>Gefuhrte Atem- und Bewegungsubungen</li>
              <li>Stimmungs- und Verlangen-Tracking</li>
              <li>Personalisierte Empfehlungen</li>
              <li>Bildungsinhalte</li>
            </ul>
            <p className="text-white/70 font-semibold">
              WICHTIGER HINWEIS / IMPORTANT NOTICE:
            </p>
            <p className="text-white/70">
              NoBlaze ist keine medizinische Behandlung, Therapie oder Beratung. Die App ersetzt keine
              professionelle medizinische oder therapeutische Hilfe. Bei ernsthaften Problemen wenden
              Sie sich bitte an qualifizierte Fachleute.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 text-[#D4A853]">
              3. Registrierung und Konto / Registration and Account
            </h2>
            <p className="text-white/70 mb-4">
              - Die Nutzung erfordert ein Benutzerkonto<br />
              - Sie mussen mindestens 18 Jahre alt sein<br />
              - Sie sind verantwortlich fur die Sicherheit Ihrer Zugangsdaten<br />
              - Ein Konto ist nicht ubertragbar
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 text-[#D4A853]">
              4. Kostenlose Testphase und Abonnement / Free Trial and Subscription
            </h2>
            <p className="text-white/70 mb-4">
              <strong>Testphase:</strong><br />
              - 7 Tage kostenloser Zugang zu allen Funktionen<br />
              - Keine automatische Verlangerung nach der Testphase<br />
              - Keine Zahlungsdaten erforderlich fur den Start der Testphase
            </p>
            <p className="text-white/70 mb-4">
              <strong>Abonnement:</strong><br />
              - Monatlich: EUR 3,99/Monat<br />
              - Jahrlich: EUR 39/Jahr<br />
              - Kundigung jederzeit moglich<br />
              - Bereits gezahlte Beitrage werden nicht erstattet
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 text-[#D4A853]">
              5. Kundigung / Cancellation
            </h2>
            <p className="text-white/70 mb-4">
              - Sie konnen Ihr Abonnement jederzeit in den App-Einstellungen kundigen<br />
              - Bei Kundigung bleibt der Zugang bis zum Ende des Abrechnungszeitraums aktiv<br />
              - Wir konnen Ihren Zugang sperren bei Verstoss gegen diese AGB
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 text-[#D4A853]">
              6. Nutzungsrechte und -pflichten / Usage Rights and Obligations
            </h2>
            <p className="text-white/70 mb-4">
              Sie durfen:
            </p>
            <ul className="list-disc list-inside text-white/70 mb-4 space-y-2">
              <li>Die App fur personliche, nicht-kommerzielle Zwecke nutzen</li>
              <li>Inhalte fur den Offline-Gebrauch herunterladen (mit Abo)</li>
            </ul>
            <p className="text-white/70 mb-4">
              Sie durfen nicht:
            </p>
            <ul className="list-disc list-inside text-white/70 mb-4 space-y-2">
              <li>Inhalte kopieren, verteilen oder offentlich zuganglich machen</li>
              <li>Die App reverse-engineeren oder modifizieren</li>
              <li>Automatisierte Systeme zur App-Nutzung einsetzen</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 text-[#D4A853]">
              7. Haftungsausschluss / Disclaimer
            </h2>
            <p className="text-white/70 mb-4">
              - Die App wird &ldquo;wie besehen&rdquo; bereitgestellt<br />
              - Wir ubernehmen keine Garantie fur bestimmte Ergebnisse<br />
              - Die Nutzung erfolgt auf eigenes Risiko<br />
              - Wir haften nicht fur Schaden, die aus der Nutzung entstehen
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 text-[#D4A853]">
              8. Anderungen der AGB / Changes to Terms
            </h2>
            <p className="text-white/70 mb-4">
              Wir behalten uns vor, diese AGB jederzeit zu andern. Bei wesentlichen Anderungen
              werden wir Sie per E-Mail informieren. Die fortgesetzte Nutzung nach Anderungen
              gilt als Zustimmung.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 text-[#D4A853]">
              9. Anwendbares Recht / Applicable Law
            </h2>
            <p className="text-white/70 mb-4">
              Es gilt deutsches Recht. Gerichtsstand ist [Stadt], Deutschland.
            </p>
            <p className="text-white/70">
              German law applies. Place of jurisdiction is [City], Germany.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 text-[#D4A853]">
              10. Kontakt / Contact
            </h2>
            <p className="text-white/70">
              Bei Fragen zu diesen AGB wenden Sie sich an:<br />
              E-Mail: support@noblaze.app
            </p>
          </section>
        </div>

        {/* Back link */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <Link href="/" className="text-[#D4A853] hover:underline">
            &larr; Zuruck zur Startseite / Back to Home
          </Link>
        </div>
      </main>
    </div>
  )
}
