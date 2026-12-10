import { motion } from 'motion/react'
import { aboutFacts, grammarFocus } from '../data'

export default function AboutEcuador() {
  return (
    <section id="about" className="border-t border-stone-200 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-xs uppercase tracking-[0.2em] text-emerald-800">About Ecuador</p>
            <h2 className="mt-3 font-serif text-4xl font-light leading-tight tracking-tight sm:text-5xl">
              Why such a small country feels so big
            </h2>
            <p className="mt-5 leading-relaxed text-stone-600">
              Ecuador takes its name from the equator, the imaginary line that divides the planet
              into two halves. Few countries offer so many different landscapes, climates and
              cultures within such short distances.
            </p>
          </div>

          <dl className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-8">
            {aboutFacts.map((fact, i) => (
              <motion.div
                key={fact.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="border-t border-stone-900 pt-5"
              >
                <dt className="font-serif text-xl tracking-tight text-stone-900">{fact.title}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-stone-600">{fact.text}</dd>
              </motion.div>
            ))}
          </dl>
        </div>

        <div className="mt-20 rounded-xl border border-stone-200 bg-stone-50 p-6 sm:p-10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-emerald-800">Language focus</p>
              <h3 className="mt-2 font-serif text-2xl tracking-tight sm:text-3xl">
                Grammar you will find in this guide
              </h3>
            </div>
            <p className="max-w-sm text-sm text-stone-500">
              Open any destination and look for these structures in the overview and travel tips.
            </p>
          </div>
          <ul className="mt-8 grid gap-px overflow-hidden rounded-lg border border-stone-200 bg-stone-200 sm:grid-cols-2">
            {grammarFocus.map((point) => (
              <li key={point.structure} className="bg-white p-5">
                <p className="text-sm font-medium text-stone-900">{point.structure}</p>
                <p className="mt-2 font-serif text-base italic leading-snug text-stone-600">
                  “{point.example}”
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
