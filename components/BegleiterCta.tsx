import Image from 'next/image'
import Link from 'next/link'

const APP_STORE_URL = 'https://apps.apple.com/de/app/adhasi-begleiter/id6822344630'

export const BEGLEITER_DEFAULT_TEXT =
  'Mehr Struktur im Alltag? Der ADHaSi Begleiter hilft dir mit Fokus-Timer, Aufgaben-Zerleger und Atemübungen. Kostenlos laden, nur für iPhone und iPad.'

interface Props {
  text?: string
}

export default function BegleiterCta({ text = BEGLEITER_DEFAULT_TEXT }: Props) {
  return (
    <div className="rounded-2xl border border-adhasi-orange bg-adhasi-orange-50 p-5 my-8 not-prose">
      <p className="font-body text-xs font-semibold uppercase tracking-widest text-adhasi-orange mb-2">
        ADHaSi Begleiter – Für Erwachsene mit ADHS
      </p>
      <p className="font-body text-sm text-neutral-700 leading-relaxed mb-4">{text}</p>
      <div className="flex flex-wrap items-center gap-4">
        <a
          href={APP_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="ADHaSi Begleiter im App Store herunterladen"
          className="inline-block"
        >
          <Image src="/badge-appstore.svg" alt="Laden im App Store" width={120} height={36} />
        </a>
        <Link href="/begleiter" className="font-body text-sm font-semibold text-adhasi-orange hover:underline">
          Mehr zur App →
        </Link>
      </div>
    </div>
  )
}
