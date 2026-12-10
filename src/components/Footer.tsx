import { ArrowUp } from 'lucide-react'
import { regions } from '../data'
import type { RegionId } from '../types/tourism'

interface FooterProps {
  onSelectRegion: (id: RegionId) => void
}

export default function Footer({ onSelectRegion }: FooterProps) {
  return (
    <footer className="bg-stone-900 text-stone-300">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-2xl text-stone-50">Discover Ecuador</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-stone-400">
              A travel guide created for an English Intermediate 2 (B1+/B2) academic project. All
              content is written in English to practise comparatives, conditionals and modal verbs.
            </p>
          </div>

          <nav aria-label="Regions" className="md:col-span-3">
            <p className="text-xs uppercase tracking-[0.2em] text-stone-500">Regions</p>
            <ul className="mt-4 space-y-2 text-sm">
              {regions.map((r) => (
                <li key={r.id}>
                  <a
                    href="#regions"
                    onClick={() => onSelectRegion(r.id)}
                    className="transition-colors hover:text-stone-50"
                  >
                    {r.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Sections" className="md:col-span-4">
            <p className="text-xs uppercase tracking-[0.2em] text-stone-500">Explore</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href="#destinations" className="transition-colors hover:text-stone-50">
                  Destinations
                </a>
              </li>
              <li>
                <a href="#about" className="transition-colors hover:text-stone-50">
                  About Ecuador
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-stone-800 pt-6 text-xs text-stone-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Photography by Wikimedia Commons contributors (
            <a
              href="/images/CREDITS.md"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-2 hover:text-stone-300"
            >
              full credits and licences
            </a>
            ). Prices and rules may change — always check official
            sources before you travel.
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 self-start text-stone-400 transition-colors hover:text-stone-50 sm:self-auto"
          >
            Back to top <ArrowUp className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
