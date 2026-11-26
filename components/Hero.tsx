import Image from 'next/image'
import Link from 'next/link'
import StoreButtons from './StoreButtons'

const BEGLEITER_URL = 'https://apps.apple.com/de/app/adhasi-begleiter/id6822344630'

export default function Hero() {
  return (
    <section className="bg-white py-16 sm:py-24 border-b border-adhasi-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row items-center gap-12">
        {/* Text */}
        <div className="flex-1 text-center lg:text-left">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-surface border border-adhasi-border text-neutral-600 text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
            <span className="w-2 h-2 rounded-full bg-adhasi-green inline-block" />
            Jetzt im App Store verfügbar ✓
          </div>

          <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 mb-6 leading-tight">
            ADHaSi – die Lern-App für Kinder mit{' '}
            <span className="text-adhasi-green">ADHS</span>
          </h1>

          <p className="font-body text-lg sm:text-xl text-neutral-600 mb-8 max-w-2xl mx-auto lg:mx-0">
            Kurze, fokussierte Lerneinheiten – speziell entwickelt für Kinder zwischen 8 und 14 Jahren
            mit ADHS. Täglich 5 Minuten, maximaler Lernerfolg.
          </p>

          <StoreButtons />

          {/* Begleiter-Teaser */}
          <div className="mt-6 pt-5 border-t border-adhasi-border flex flex-col sm:flex-row sm:items-center gap-3 justify-center lg:justify-start">
            <span className="font-body text-xs text-neutral-400 whitespace-nowrap">
              Für Erwachsene mit ADHS: jetzt im App Store
            </span>
            <a
              href={BEGLEITER_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="ADHaSi Begleiter im App Store laden"
              className="inline-block flex-shrink-0"
            >
              <Image
                src="/badge-appstore.svg"
                alt="ADHaSi Begleiter im App Store laden"
                width={110}
                height={33}
              />
            </a>
            <Link
              href="/begleiter"
              className="font-body text-xs font-semibold text-adhasi-orange hover:underline whitespace-nowrap"
            >
              Mehr zum ADHaSi Begleiter →
            </Link>
          </div>
        </div>

        {/* Logo illustration */}
        <div className="flex-shrink-0 flex items-center justify-center">
          <Image
            src="/Logo.png"
            alt="ADHaSi App — Lern-Cowboy und Pferd"
            width={400}
            height={400}
            className="w-64 sm:w-80 lg:w-[400px] h-auto"
            priority
          />
        </div>
      </div>
    </section>
  )
}
