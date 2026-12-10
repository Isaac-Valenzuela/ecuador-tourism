import { useCallback, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import AboutEcuador from './components/AboutEcuador'
import CategoryFilter from './components/CategoryFilter'
import DestinationCard from './components/DestinationCard'
import DestinationModal from './components/DestinationModal'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import RegionTabs from './components/RegionTabs'
import { categoryFilters, destinationsByRegion, filterDestinations, regions } from './data'
import type { CategoryFilterValue, Destination, RegionId } from './types/tourism'

export default function App() {
  const [regionId, setRegionId] = useState<RegionId>('coast')
  const [category, setCategory] = useState<CategoryFilterValue>('All')
  const [selected, setSelected] = useState<Destination | null>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)

  const activeRegion = regions.find((r) => r.id === regionId) ?? regions[0]
  const visible = useMemo(() => filterDestinations(regionId, category), [regionId, category])

  const counts = useMemo(() => {
    const list = destinationsByRegion[regionId]
    return Object.fromEntries(
      categoryFilters.map((c) => [
        c,
        c === 'All' ? list.length : list.filter((d) => d.categories.includes(c)).length,
      ]),
    ) as Record<CategoryFilterValue, number>
  }, [regionId])

  const openDestination = useCallback((destination: Destination, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger
    setSelected(destination)
  }, [])

  const closeDestination = useCallback(() => setSelected(null), [])

  const selectedRegion = selected ? regions.find((r) => r.id === selected.regionId) : undefined

  return (
    <>
      <Navbar />
      <main>
        <Hero />

        <section id="regions" className="mx-auto max-w-6xl px-5 pt-20 sm:px-8 lg:pt-28">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-emerald-800">Explore by region</p>
            <h2 className="mt-3 font-serif text-4xl font-light leading-tight tracking-tight sm:text-5xl">
              Choose your world
            </h2>
            <p className="mt-4 leading-relaxed text-stone-600">
              Each region has its own climate, landscapes and traditions. Select one to learn what
              makes it different from the others, and then discover its best destinations below.
            </p>
          </div>
          <RegionTabs regions={regions} activeId={regionId} onChange={setRegionId} />
        </section>

        <section
          id="destinations"
          aria-labelledby="destinations-heading"
          className="mx-auto max-w-6xl px-5 pb-24 sm:px-8 lg:pb-32"
        >
          <div className="flex flex-col gap-5 border-t border-stone-200 pt-10 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-stone-500">Destinations</p>
              <h2
                id="destinations-heading"
                className="mt-2 font-serif text-3xl tracking-tight sm:text-4xl"
              >
                Where to go in the{' '}
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={activeRegion.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="inline-block italic text-emerald-800"
                  >
                    {activeRegion.name}
                  </motion.span>
                </AnimatePresence>
              </h2>
            </div>
            <CategoryFilter
              options={categoryFilters}
              active={category}
              counts={counts}
              onChange={setCategory}
            />
          </div>

          <p className="sr-only" aria-live="polite">
            {`Showing ${visible.length} ${visible.length === 1 ? 'destination' : 'destinations'} in the ${activeRegion.name}.`}
          </p>

          <motion.div layout className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visible.map((destination, i) => (
                <DestinationCard
                  key={destination.id}
                  destination={destination}
                  index={i}
                  onSelect={openDestination}
                />
              ))}
            </AnimatePresence>
          </motion.div>

          <AnimatePresence>
            {visible.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mt-4 rounded-lg border border-dashed border-stone-300 px-6 py-14 text-center"
              >
                <p className="font-serif text-xl text-stone-800">
                  No {category.toLowerCase()} destinations here yet.
                </p>
                <p className="mt-2 text-sm text-stone-500">
                  If you choose another category, you will find more places to visit.
                </p>
                <button
                  type="button"
                  onClick={() => setCategory('All')}
                  className="mt-5 text-sm font-medium text-emerald-800 underline underline-offset-4"
                >
                  Show all destinations
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        <AboutEcuador />
      </main>

      <Footer onSelectRegion={setRegionId} />

      <AnimatePresence onExitComplete={() => triggerRef.current?.focus()}>
        {selected && selectedRegion && (
          <DestinationModal
            key={selected.id}
            destination={selected}
            region={selectedRegion}
            onClose={closeDestination}
          />
        )}
      </AnimatePresence>
    </>
  )
}
