import { useRef } from 'react'
import type { KeyboardEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Mountain, Thermometer, Trees, Turtle, Waves } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { Region, RegionId } from '../types/tourism'

const regionIcons: Record<RegionId, LucideIcon> = {
  coast: Waves,
  andes: Mountain,
  amazon: Trees,
  galapagos: Turtle,
}

interface RegionTabsProps {
  regions: Region[]
  activeId: RegionId
  onChange: (id: RegionId) => void
}

export default function RegionTabs({ regions, activeId, onChange }: RegionTabsProps) {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const active = regions.find((r) => r.id === activeId) ?? regions[0]

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = regions.findIndex((r) => r.id === activeId)
    let next = index
    if (event.key === 'ArrowRight') next = (index + 1) % regions.length
    else if (event.key === 'ArrowLeft') next = (index - 1 + regions.length) % regions.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = regions.length - 1
    else return
    event.preventDefault()
    onChange(regions[next].id)
    tabRefs.current[next]?.focus()
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Regions of Ecuador"
        onKeyDown={handleKeyDown}
        className="scrollbar-none -mx-5 flex overflow-x-auto border-b border-stone-200 px-5 sm:mx-0 sm:px-0"
      >
        {regions.map((region, i) => {
          const Icon = regionIcons[region.id]
          const selected = region.id === activeId
          return (
            <button
              key={region.id}
              ref={(el) => {
                tabRefs.current[i] = el
              }}
              id={`region-tab-${region.id}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls="region-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => onChange(region.id)}
              className={`relative flex shrink-0 items-center gap-2 px-4 py-4 text-sm transition-colors sm:px-6 sm:text-base ${
                selected ? 'text-stone-900' : 'text-stone-500 hover:text-stone-800'
              }`}
            >
              <Icon className={`size-4 ${selected ? 'text-emerald-800' : ''}`} aria-hidden="true" />
              <span className="font-medium">{region.name}</span>
              {selected && (
                <motion.span
                  layoutId="region-tab-indicator"
                  className="absolute inset-x-0 -bottom-px h-0.5 bg-emerald-800"
                  transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                />
              )}
            </button>
          )
        })}
      </div>

      <div
        id="region-panel"
        role="tabpanel"
        aria-labelledby={`region-tab-${active.id}`}
        className="relative"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="grid gap-10 py-10 lg:grid-cols-12 lg:gap-12 lg:py-14"
          >
            <div className="lg:col-span-7">
              <p className="text-xs uppercase tracking-[0.2em] text-emerald-800">{active.tagline}</p>
              <h3 className="mt-3 font-serif text-4xl font-light tracking-tight sm:text-5xl">
                The {active.name}
              </h3>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-stone-600 sm:text-lg">
                {active.description}
              </p>
            </div>

            <aside className="lg:col-span-5">
              <div className="border-l-2 border-emerald-800 pl-5">
                <p className="font-serif text-5xl font-light text-stone-900">
                  {active.highlightStat.value}
                </p>
                <p className="mt-1 text-sm text-stone-500">{active.highlightStat.label}</p>
              </div>
              <dl className="mt-8 divide-y divide-stone-200 border-y border-stone-200 text-sm">
                <div className="grid gap-1 py-4 sm:grid-cols-[7rem_1fr] sm:gap-4">
                  <dt className="flex items-center gap-1.5 font-medium text-stone-900">
                    <Thermometer className="size-3.5 text-emerald-800" aria-hidden="true" />
                    Climate
                  </dt>
                  <dd className="leading-relaxed text-stone-600">{active.climate}</dd>
                </div>
                <div className="grid gap-1 py-4 sm:grid-cols-[7rem_1fr] sm:gap-4">
                  <dt className="flex items-center gap-1.5 font-medium text-stone-900">
                    <Mountain className="size-3.5 text-emerald-800" aria-hidden="true" />
                    Geography
                  </dt>
                  <dd className="leading-relaxed text-stone-600">{active.geography}</dd>
                </div>
              </dl>
            </aside>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
