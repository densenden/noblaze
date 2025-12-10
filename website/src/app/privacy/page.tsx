import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for NoBlaze - Learn how we handle your data.',
}

export default function PrivacyPage() {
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
          Datenschutzerklarung / Privacy Policy
        </h1>

        <div className="prose prose-invert prose-lg max-w-none">
          <p className="text-white/70 mb-8">
            Zuletzt aktualisiert / Last updated: December 2024
          </p>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 text-[#D4A853]">
              1. Verantwortlicher / Data Controller
            </h2>
            <p className="text-white/70 mb-4">
              Studio Sen<br />
              [Address placeholder]<br />
              E-Mail: support@noblaze.app
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 text-[#D4A853]">
              2. Welche Daten wir erfassen / Data We Collect
            </h2>
            <h3 className="text-xl font-medium mb-2 text-white">Account-Daten / Account Data</h3>
            <p className="text-white/70 mb-4">
              - E-Mail-Adresse<br />
              - Name (optional)<br />
              - Sprachpraferenz
            </p>

            <h3 className="text-xl font-medium mb-2 text-white">Nutzungsdaten / Usage Data</h3>
            <p className="text-white/70 mb-4">
              - Abgeschlossene Sessions<br />
              - Stimmungs- und Verlangen-Tracking (freiwillig)<br />
              - App-Nutzungsstatistiken
            </p>

            <h3 className="text-xl font-medium mb-2 text-white">Zahlungsdaten / Payment Data</h3>
            <p className="text-white/70 mb-4">
              Zahlungen werden uber Stripe abgewickelt. Wir speichern keine Kreditkartendaten.
              Payments are processed via Stripe. We do not store credit card information.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 text-[#D4A853]">
              3. Zweck der Datenverarbeitung / Purpose of Data Processing
            </h2>
            <p className="text-white/70 mb-4">
              Wir verwenden Ihre Daten ausschliesslich fur:
            </p>
            <ul className="list-disc list-inside text-white/70 mb-4 space-y-2">
              <li>Bereitstellung der App-Funktionen</li>
              <li>Personalisierung Ihrer Erfahrung</li>
              <li>Abrechnung und Abonnementverwaltung</li>
              <li>Kommunikation (z.B. Support-Anfragen)</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 text-[#D4A853]">
              4. Datenweitergabe / Data Sharing
            </h2>
            <p className="text-white/70 mb-4">
              Wir verkaufen Ihre Daten nicht an Dritte. Dienstleister, die wir nutzen:
            </p>
            <ul className="list-disc list-inside text-white/70 mb-4 space-y-2">
              <li>Supabase (Datenbank-Hosting)</li>
              <li>Stripe (Zahlungsabwicklung)</li>
              <li>Clerk (Authentifizierung)</li>
              <li>Vercel (Website-Hosting)</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 text-[#D4A853]">
              5. Ihre Rechte / Your Rights
            </h2>
            <p className="text-white/70 mb-4">
              Sie haben das Recht auf:
            </p>
            <ul className="list-disc list-inside text-white/70 mb-4 space-y-2">
              <li>Auskunft uber Ihre gespeicherten Daten</li>
              <li>Berichtigung unrichtiger Daten</li>
              <li>Loschung Ihrer Daten</li>
              <li>Datenubertragbarkeit</li>
              <li>Widerruf von Einwilligungen</li>
            </ul>
            <p className="text-white/70">
              Kontaktieren Sie uns unter support@noblaze.app fur Anfragen.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 text-[#D4A853]">
              6. Datensicherheit / Data Security
            </h2>
            <p className="text-white/70 mb-4">
              Wir setzen technische und organisatorische Massnahmen ein, um Ihre Daten zu schutzen,
              einschliesslich Verschlusselung bei der Ubertragung und Speicherung.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 text-[#D4A853]">
              7. Kontakt / Contact
            </h2>
            <p className="text-white/70">
              Bei Fragen zum Datenschutz wenden Sie sich an:<br />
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
