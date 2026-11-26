import Image from 'next/image'
import Link from 'next/link'
import StructuredData from '@/components/StructuredData'
import { defaultMetadata, faqJsonLd } from '@/lib/seo'
import type { Metadata } from 'next'

export const metadata: Metadata = defaultMetadata({
  title: 'ADHaSi Begleiter – Die iOS-App für Erwachsene mit ADHS',
  description:
    'ADHaSi Begleiter: Aufgaben zerlegen, fokussiert arbeiten, zur Ruhe kommen. Kostenlos laden, Pro einmalig freischalten. Nur für iPhone und iPad.',
  path: '/begleiter',
})

const APP_STORE_URL = 'https://apps.apple.com/de/app/adhasi-begleiter/id6822344630'

const tools = [
  { icon: '🗓️', title: 'Eisenhower-Matrix', desc: 'Wichtiges von Dringendem trennen und Prioritäten klären.' },
  { icon: '⏱️', title: 'Fokus-Timer', desc: 'In festen Blöcken arbeiten, Pausen bewusst einlegen.' },
  { icon: '💚', title: 'Stärken-Check', desc: 'Eigene Stärken erkennen und im Alltag bewusst einsetzen.' },
  { icon: '🧘', title: 'Atemübungen', desc: '4·6, Box-Atmung und 4·7·8 – zur Ruhe kommen in Minuten.' },
  { icon: '🧩', title: 'Aufgaben-Zerleger', desc: 'Große Aufgaben in kleine, machbare Schritte aufteilen.' },
  { icon: '📔', title: 'Tagebuch', desc: 'Muster erkennen und den eigenen Alltag auswerten.' },
  { icon: '🔁', title: 'Routinen & Fokus-Klänge', desc: 'Gewohnheiten aufbauen, Zeitgefühl stärken, konzentriert bleiben.' },
  { icon: '📋', title: 'Arzttermin-Mappe', desc: 'Wichtige Infos als PDF zusammenstellen und mitbringen.' },
]

const freeFeatures = [
  'Eisenhower-Matrix',
  'Fokus-Timer',
  'Stärken-Check',
  '2 Atemübungen (4·6 & Box-Atmung)',
  'Aufgaben-Zerleger (3 pro Woche)',
  'Tagebuch (7 Tage)',
]

const proFeatures = [
  'Tagebuch unbegrenzt',
  'Aufgaben-Zerleger unbegrenzt',
  'Alle Atemübungen (inkl. 4·7·8)',
  'Muster & Auswertung',
  'Mehr Tools',
  'Arzttermin-Mappe (PDF)',
]

const ratgeberTeaser = [
  {
    icon: '🗓️',
    title: 'Tagesstruktur bei ADHS',
    teaser: 'Ein verlässlicher Tagesablauf nimmt Entscheidungsdruck aus dem Alltag.',
    href: '/ratgeber/erwachsene/tagesstruktur',
  },
  {
    icon: '🗺️',
    title: 'Visualisierung & Aufgaben-Zerleger',
    teaser: 'Was Sie sehen, behalten Sie im Blick. Visuelle Hilfsmittel entlasten das Arbeitsgedächtnis.',
    href: '/ratgeber/erwachsene/visualisierung',
  },
  {
    icon: '🏃',
    title: 'Bewegung & Sport bei ADHS',
    teaser: 'Bewegung hilft vielen Erwachsenen mit ADHS, überschüssige Energie abzubauen und den Kopf freizubekommen.',
    href: '/ratgeber/erwachsene/bewegung',
  },
]

const faqItems = [
  {
    question: 'Was kostet ADHaSi Begleiter?',
    answer:
      'Die App ist kostenlos erhältlich. Wer mehr möchte, kann Pro einmalig für 19,99 € freischalten – kein Abo, keine Testphase.',
  },
  {
    question: 'Brauche ich ein Abo?',
    answer: 'Nein. Pro ist ein einmaliger Kauf ohne wiederkehrende Gebühren.',
  },
  {
    question: 'Gibt es ADHaSi Begleiter für Android?',
    answer: 'Nein, die App ist aktuell nur für iPhone und iPad verfügbar.',
  },
  {
    question: 'Ersetzt die App eine Therapie oder ärztliche Behandlung?',
    answer:
      'Nein. ADHaSi Begleiter ist ein Alltagshelfer und keine medizinische Leistung. Er ersetzt keine Diagnose, Beratung oder Behandlung durch Fachpersonen.',
  },
  {
    question: 'Wo werden meine Daten gespeichert?',
    answer:
      'Tagebucheinträge, Routinen und alle weiteren persönlichen Daten werden ausschließlich lokal auf deinem Gerät gespeichert und nicht an uns oder Dritte übertragen. Weitere Details findest du in unserer Datenschutzerklärung.',
  },
]

export default function BegleiterPage() {
  return (
    <>
      <StructuredData data={faqJsonLd(faqItems)} />

      {/* Hero */}
      <section className="bg-white py-16 sm:py-24 border-b border-adhasi-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-adhasi-orange mb-4">
            Für Erwachsene mit ADHS
          </p>
          <h1 className="font-heading text-3xl sm:text-5xl font-bold text-neutral-900 mb-6 leading-tight">
            ADHaSi Begleiter –{' '}
            <span className="text-adhasi-orange">Dein Alltagshelfer bei ADHS</span>
          </h1>
          <p className="font-body text-lg sm:text-xl text-neutral-600 mb-8 max-w-2xl mx-auto">
            Die iOS-App für Erwachsene mit ADHS: Aufgaben zerlegen, fokussiert arbeiten, zur Ruhe kommen.
            Kostenlos laden, Pro einmalig freischalten.
          </p>
          <a
            href={APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="ADHaSi Begleiter im App Store herunterladen"
            className="inline-block"
          >
            <Image src="/badge-appstore.svg" alt="Laden im App Store" width={160} height={48} />
          </a>
          <p className="font-body text-sm text-neutral-400 mt-3">Nur für iPhone und iPad. Kostenlos laden.</p>
        </div>
      </section>

      {/* Methoden & Tools */}
      <section className="py-16 sm:py-20 bg-surface border-b border-adhasi-border" aria-labelledby="tools-heading">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2
            id="tools-heading"
            className="font-heading text-3xl sm:text-4xl font-bold text-center text-neutral-900 mb-4"
          >
            Methoden &amp; Tools
          </h2>
          <p className="text-center font-body text-neutral-500 mb-12 max-w-xl mx-auto">
            Alle Werkzeuge basieren auf bewährten Methoden – direkt in der App, ohne Anmeldung.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {tools.map((t) => (
              <div
                key={t.title}
                className="flex gap-3 bg-white border border-adhasi-border rounded-xl px-4 py-4"
              >
                <span className="text-2xl flex-shrink-0">{t.icon}</span>
                <div>
                  <p className="font-body font-semibold text-sm text-neutral-900">{t.title}</p>
                  <p className="font-body text-xs text-neutral-500 mt-1 leading-relaxed">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gratis oder Pro */}
      <section className="py-16 sm:py-20 bg-white border-b border-adhasi-border" aria-labelledby="pricing-heading">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2
            id="pricing-heading"
            className="font-heading text-3xl sm:text-4xl font-bold text-center text-neutral-900 mb-4"
          >
            Gratis oder Pro
          </h2>
          <p className="text-center font-body text-neutral-500 mb-12 max-w-xl mx-auto">
            Kein Abo. Pro einmalig freischalten – für immer.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Gratis */}
            <div className="border border-adhasi-border rounded-2xl p-6">
              <p className="font-heading text-xl font-bold text-neutral-900 mb-1">Gratis</p>
              <p className="font-body text-sm text-neutral-500 mb-6">Kostenlos, kein Account nötig</p>
              <ul className="space-y-3">
                {freeFeatures.map((f) => (
                  <li key={f} className="flex items-start gap-2 font-body text-sm text-neutral-700">
                    <span className="w-5 h-5 rounded-full bg-neutral-200 flex-shrink-0 flex items-center justify-center text-neutral-600 text-xs font-bold mt-0.5">
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            {/* Pro */}
            <div className="border-2 border-adhasi-orange bg-adhasi-orange-50 rounded-2xl p-6">
              <p className="font-heading text-xl font-bold text-neutral-900 mb-1">Pro</p>
              <p className="font-heading text-2xl font-bold text-adhasi-orange mb-1">19,99 €</p>
              <p className="font-body text-xs text-neutral-500 mb-6">Einmalig – kein Abo, keine Testphase</p>
              <ul className="space-y-3">
                {proFeatures.map((f) => (
                  <li key={f} className="flex items-start gap-2 font-body text-sm text-neutral-700">
                    <span className="w-5 h-5 rounded-full bg-adhasi-orange flex-shrink-0 flex items-center justify-center text-white text-xs font-bold mt-0.5">
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Ratgeber-Teaser */}
      <section
        className="py-16 sm:py-20 bg-surface border-b border-adhasi-border"
        aria-labelledby="ratgeber-begleiter-heading"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2
            id="ratgeber-begleiter-heading"
            className="font-heading text-3xl sm:text-4xl font-bold text-center text-neutral-900 mb-4"
          >
            Aus dem Ratgeber für Erwachsene
          </h2>
          <p className="text-center font-body text-neutral-500 mb-12 max-w-xl mx-auto">
            Hintergrundwissen und Tipps, die zur App passen.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {ratgeberTeaser.map((a) => (
              <Link
                key={a.href}
                href={a.href}
                className="group flex flex-col gap-3 bg-white border border-adhasi-border rounded-2xl p-5 hover:border-adhasi-orange hover:shadow-sm transition-all"
              >
                <span className="text-3xl" aria-hidden="true">{a.icon}</span>
                <p className="font-heading font-semibold text-neutral-900 group-hover:text-adhasi-orange transition-colors">
                  {a.title}
                </p>
                <p className="font-body text-sm text-neutral-500 leading-relaxed">{a.teaser}</p>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/ratgeber/erwachsene"
              className="font-body font-semibold text-adhasi-orange hover:underline"
            >
              Alle Ratgeber für Erwachsene →
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-20 bg-white border-b border-adhasi-border" aria-labelledby="faq-begleiter-heading">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <h2
            id="faq-begleiter-heading"
            className="font-heading text-3xl sm:text-4xl font-bold text-center text-neutral-900 mb-10"
          >
            Häufige Fragen
          </h2>
          <div className="flex flex-col divide-y divide-adhasi-border">
            {faqItems.map((item, i) => (
              <details key={item.question} className="group py-4">
                <summary className="font-body font-semibold text-neutral-900 cursor-pointer list-none flex items-center justify-between gap-4">
                  {item.question}
                  <svg
                    className="w-4 h-4 flex-shrink-0 text-neutral-400 transition-transform group-open:rotate-180"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                      clipRule="evenodd"
                    />
                  </svg>
                </summary>
                <p className="font-body text-sm text-neutral-600 mt-3 leading-relaxed">
                  {item.answer}
                  {i === 4 && (
                    <>
                      {' '}
                      <Link href="/datenschutz" className="text-adhasi-orange hover:underline">
                        Datenschutzerklärung →
                      </Link>
                    </>
                  )}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Haftungshinweis */}
      <section className="py-10 bg-surface border-b border-adhasi-border">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <p className="font-body text-xs text-neutral-400 leading-relaxed">
            ADHaSi Begleiter ist ein Alltagshelfer und keine medizinische Leistung. Er ersetzt keine Diagnose,
            Beratung oder Behandlung durch Fachpersonen. Es wird kein Heilversprechen gegeben.
          </p>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-16 sm:py-20 bg-adhasi-orange" aria-labelledby="cta-begleiter-heading">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <h2
            id="cta-begleiter-heading"
            className="font-heading text-3xl sm:text-4xl font-bold text-white mb-4"
          >
            Jetzt kostenlos herunterladen
          </h2>
          <p className="font-body text-white/90 text-lg mb-8">Nur für iPhone und iPad. Kostenlos laden.</p>
          <a
            href={APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="ADHaSi Begleiter im App Store herunterladen"
            className="inline-block"
          >
            <Image src="/badge-appstore.svg" alt="Laden im App Store" width={160} height={48} />
          </a>
        </div>
      </section>
    </>
  )
}
