import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Impressum',
  description: 'Impressum fur NoBlaze - Rechtliche Angaben und Kontaktinformationen.',
}

export default function ImpressumPage() {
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
        <h1 className="text-3xl sm:text-4xl font-bold mb-8">Impressum</h1>

        <div className="prose prose-invert prose-lg max-w-none">
          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 text-[#D4A853]">
              Angaben gemaess Paragraph 5 TMG
            </h2>
            <p className="text-white/70 mb-4">
              Studio Sen<br />
              [Strasse und Hausnummer]<br />
              [PLZ und Ort]<br />
              Deutschland
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 text-[#D4A853]">Kontakt</h2>
            <p className="text-white/70 mb-4">
              E-Mail: support@noblaze.app<br />
              Website: https://noblaze.app
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 text-[#D4A853]">
              Vertreten durch
            </h2>
            <p className="text-white/70 mb-4">[Name des Vertretungsberechtigten]</p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 text-[#D4A853]">
              Umsatzsteuer-ID
            </h2>
            <p className="text-white/70 mb-4">
              Umsatzsteuer-Identifikationsnummer gemaess Paragraph 27a Umsatzsteuergesetz:<br />
              [USt-IdNr. falls vorhanden]
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 text-[#D4A853]">
              Verantwortlich fur den Inhalt nach Paragraph 55 Abs. 2 RStV
            </h2>
            <p className="text-white/70 mb-4">
              [Name]<br />
              [Adresse]
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 text-[#D4A853]">
              EU-Streitschlichtung
            </h2>
            <p className="text-white/70 mb-4">
              Die Europaische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:{' '}
              <a
                href="https://ec.europa.eu/consumers/odr/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D4A853] hover:underline"
              >
                https://ec.europa.eu/consumers/odr/
              </a>
            </p>
            <p className="text-white/70 mb-4">
              Unsere E-Mail-Adresse finden Sie oben im Impressum.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 text-[#D4A853]">
              Verbraucherstreitbeilegung / Universalschlichtungsstelle
            </h2>
            <p className="text-white/70 mb-4">
              Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
              Verbraucherschlichtungsstelle teilzunehmen.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 text-[#D4A853]">
              Haftung fur Inhalte
            </h2>
            <p className="text-white/70 mb-4">
              Als Diensteanbieter sind wir gemaess Paragraph 7 Abs.1 TMG fur eigene Inhalte auf diesen
              Seiten nach den allgemeinen Gesetzen verantwortlich. Nach Paragraphen 8 bis 10 TMG sind wir als
              Diensteanbieter jedoch nicht verpflichtet, ubermittelte oder gespeicherte fremde
              Informationen zu uberwachen oder nach Umstanden zu forschen, die auf eine rechtswidrige
              Tatigkeit hinweisen.
            </p>
            <p className="text-white/70 mb-4">
              Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den
              allgemeinen Gesetzen bleiben hiervon unberuhrt. Eine diesbezugliche Haftung ist jedoch
              erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung moglich. Bei
              Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend
              entfernen.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 text-[#D4A853]">
              Haftung fur Links
            </h2>
            <p className="text-white/70 mb-4">
              Unser Angebot enthalt Links zu externen Websites Dritter, auf deren Inhalte wir keinen
              Einfluss haben. Deshalb konnen wir fur diese fremden Inhalte auch keine Gewahr
              ubernehmen. Fur die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder
              Betreiber der Seiten verantwortlich.
            </p>
            <p className="text-white/70 mb-4">
              Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mogliche Rechtsverstsse
              uberpruft. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar. Eine
              permanente inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne konkrete
              Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von
              Rechtsverletzungen werden wir derartige Links umgehend entfernen.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 text-[#D4A853]">Urheberrecht</h2>
            <p className="text-white/70 mb-4">
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen
              dem deutschen Urheberrecht. Die Vervielfaltigung, Bearbeitung, Verbreitung und jede Art
              der Verwertung ausserhalb der Grenzen des Urheberrechtes bedurfen der schriftlichen
              Zustimmung des jeweiligen Autors bzw. Erstellers.
            </p>
            <p className="text-white/70 mb-4">
              Downloads und Kopien dieser Seite sind nur fur den privaten, nicht kommerziellen Gebrauch
              gestattet.
            </p>
            <p className="text-white/70 mb-4">
              Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die
              Urheberrechte Dritter beachtet. Insbesondere werden Inhalte Dritter als solche
              gekennzeichnet. Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam werden,
              bitten wir um einen entsprechenden Hinweis. Bei Bekanntwerden von Rechtsverletzungen
              werden wir derartige Inhalte umgehend entfernen.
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
