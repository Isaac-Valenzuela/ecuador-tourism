import { motion } from 'motion/react'
import { ArrowDown } from 'lucide-react'
import SmartImage from './SmartImage'
import { heroFacts, heroImage, regions } from '../data'

export default function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col bg-stone-900 text-stone-50">
      <SmartImage
        src={heroImage}
        alt="Snow-capped Chimborazo volcano rising above the páramo grasslands of the Ecuadorian Andes"
        fallbackLabel="Chimborazo, Ecuador"
        loading="eager"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-b from-stone-950/70 via-stone-950/45 to-stone-950/85"
      />

      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-end px-5 pb-12 pt-28 sm:px-8 sm:pb-16">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-5 text-xs uppercase tracking-[0.25em] text-stone-300"
        >
          A travel guide to the middle of the world
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="max-w-4xl font-serif text-5xl font-light leading-[1.02] tracking-tight sm:text-7xl lg:text-8xl"
        >
          Four worlds.
          <br />
          <span className="italic text-emerald-200">One small country.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-stone-200 sm:text-lg"
        >
          Ecuador is one of the smallest countries in South America, but it is also one of the most
          diverse. If you travel for just a few hours, you will move from Pacific beaches to snowy
          volcanoes, and from the Amazon rainforest to the islands that inspired Charles Darwin.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4"
        >
          <a
            href="#regions"
            className="group inline-flex items-center gap-2 rounded-full bg-stone-50 px-6 py-3 text-sm font-medium text-stone-900 transition-colors hover:bg-emerald-50"
          >
            Start exploring
            <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
          </a>
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-stone-300">
            {regions.map((r) => (
              <li key={r.id}>{r.name}</li>
            ))}
          </ul>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-14 grid grid-cols-2 gap-px overflow-hidden border-t border-stone-50/20 pt-6 sm:grid-cols-4"
        >
          {heroFacts.map((fact) => (
            <div key={fact.label} className="pr-4 pb-4 sm:pb-0">
              <dt className="sr-only">{fact.label}</dt>
              <dd className="font-serif text-3xl font-light sm:text-4xl">{fact.value}</dd>
              <dd className="mt-1 text-xs leading-snug text-stone-300 sm:text-sm">{fact.label}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  )
}
