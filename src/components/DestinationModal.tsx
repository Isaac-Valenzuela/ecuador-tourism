import { useEffect, useId, useRef, useState } from 'react'
import type { KeyboardEvent as ReactKeyboardEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { BookOpen, Compass, Lightbulb, MapPin, Mountain, Quote, Utensils, X } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { Destination, Region } from '../types/tourism'
import CategoryBadge from './CategoryBadge'
import SmartImage from './SmartImage'

type DetailTab = 'overview' | 'activities' | 'food' | 'tips'

const detailTabs: { id: DetailTab; label: string; icon: LucideIcon }[] = [
  { id: 'overview', label: 'Overview', icon: BookOpen },
  { id: 'activities', label: 'Activities', icon: Compass },
  { id: 'food', label: 'Local Food', icon: Utensils },
  { id: 'tips', label: 'Travel Tips', icon: Lightbulb },
]

interface DestinationModalProps {
  destination: Destination
  region: Region
  onClose: () => void
}

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'

export default function DestinationModal({ destination, region, onClose }: DestinationModalProps) {
  const [tab, setTab] = useState<DetailTab>('overview')
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const baseId = useId()
  const titleId = `${baseId}-title`

  // Escape to close, focus trap, body scroll lock and initial focus.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== 'Tab' || !dialogRef.current) return
      const nodes = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE))
      if (nodes.length === 0) return
      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [onClose])

  const selectTab = (next: DetailTab) => {
    setTab(next)
    contentRef.current?.scrollTo({ top: 0 })
  }

  const onTabKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const index = detailTabs.findIndex((t) => t.id === tab)
    let next = index
    if (event.key === 'ArrowRight') next = (index + 1) % detailTabs.length
    else if (event.key === 'ArrowLeft') next = (index - 1 + detailTabs.length) % detailTabs.length
    else return
    event.preventDefault()
    selectTab(detailTabs[next].id)
    tabRefs.current[next]?.focus()
  }

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-stone-950/60 backdrop-blur-sm"
      />

      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        initial={{ opacity: 0, y: 32, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 320, damping: 32 }}
        className="relative flex max-h-[92svh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl bg-stone-50 shadow-2xl sm:rounded-xl"
      >
        {/* Header image */}
        <div className="relative h-44 shrink-0 bg-stone-300 sm:h-60">
          <SmartImage
            src={destination.imageUrl}
            alt={destination.name}
            fallbackLabel={destination.name}
            loading="eager"
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-stone-950/80 via-stone-950/20 to-transparent"
          />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="absolute right-3 top-3 rounded-full bg-stone-50/90 p-2 text-stone-900 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
          >
            <X className="size-4" />
          </button>
          <div className="absolute inset-x-0 bottom-0 px-6 pb-5 text-stone-50 sm:px-8">
            <p className="flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-stone-200">
              <MapPin className="size-3.5" aria-hidden="true" />
              {destination.province} · {region.name}
            </p>
            <h2 id={titleId} className="mt-1.5 font-serif text-3xl leading-tight tracking-tight sm:text-4xl">
              {destination.name}
            </h2>
          </div>
        </div>

        {/* Sub-tabs */}
        <div
          role="tablist"
          aria-label={`${destination.name} details`}
          onKeyDown={onTabKeyDown}
          className="scrollbar-none flex shrink-0 overflow-x-auto border-b border-stone-200 px-3 sm:px-5"
        >
          {detailTabs.map((t, i) => {
            const selected = t.id === tab
            const Icon = t.icon
            return (
              <button
                key={t.id}
                ref={(el) => {
                  tabRefs.current[i] = el
                }}
                id={`${baseId}-tab-${t.id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => selectTab(t.id)}
                className={`relative flex shrink-0 items-center gap-1.5 px-3 py-3.5 text-sm transition-colors ${
                  selected ? 'text-stone-900' : 'text-stone-500 hover:text-stone-800'
                }`}
              >
                <Icon className={`size-4 ${selected ? 'text-emerald-800' : ''}`} aria-hidden="true" />
                {t.label}
                {selected && (
                  <motion.span
                    layoutId={`${baseId}-tab-indicator`}
                    className="absolute inset-x-2 -bottom-px h-0.5 bg-emerald-800"
                    transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                  />
                )}
              </button>
            )
          })}
        </div>

        {/* Panel */}
        <div
          ref={contentRef}
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${tab}`}
          tabIndex={0}
          className="flex-1 overflow-y-auto overscroll-contain px-6 py-7 focus:outline-none sm:px-8"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={tab}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
            >
              {tab === 'overview' && <OverviewPanel destination={destination} />}
              {tab === 'activities' && <ActivitiesPanel destination={destination} />}
              {tab === 'food' && <FoodPanel destination={destination} />}
              {tab === 'tips' && <TipsPanel destination={destination} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  )
}

function PanelHeading({ children }: { children: string }) {
  return (
    <h3 className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-emerald-800">
      {children}
    </h3>
  )
}

function OverviewPanel({ destination }: { destination: Destination }) {
  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-3 border-b border-stone-200 pb-5 text-sm text-stone-600">
        <span className="flex items-center gap-1.5">
          <Mountain className="size-4 text-emerald-800" aria-hidden="true" />
          {destination.altitudeOrClimate}
        </span>
        <span className="flex flex-wrap gap-1.5">
          {destination.categories.map((c) => (
            <CategoryBadge key={c} category={c} />
          ))}
        </span>
      </div>

      <div className="space-y-4 text-[15px] leading-relaxed text-stone-700 sm:text-base">
        {destination.overview.map((paragraph, i) => (
          <p
            key={i}
            className={
              i === 0
                ? 'first-letter:float-left first-letter:mr-2 first-letter:font-serif first-letter:text-5xl first-letter:leading-[0.9] first-letter:text-emerald-800'
                : undefined
            }
          >
            {paragraph}
          </p>
        ))}
      </div>

      <figure className="mt-8 rounded-lg border border-emerald-800/15 bg-emerald-50/60 p-5 sm:p-6">
        <Quote className="size-5 text-emerald-800/60" aria-hidden="true" />
        <blockquote className="mt-2 font-serif text-lg italic leading-snug text-stone-800 sm:text-xl">
          {destination.culturalNote}
        </blockquote>
        <figcaption className="mt-3 text-xs uppercase tracking-[0.18em] text-emerald-800">
          Cultural context
        </figcaption>
      </figure>
    </div>
  )
}

function ActivitiesPanel({ destination }: { destination: Destination }) {
  return (
    <div>
      <PanelHeading>Recommended experiences</PanelHeading>
      <ol className="divide-y divide-stone-200">
        {destination.activities.map((activity, i) => (
          <li key={activity.title} className="grid grid-cols-[2.5rem_1fr] gap-2 py-4 first:pt-0">
            <span className="font-serif text-2xl leading-none text-stone-300">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div>
              <h4 className="font-medium text-stone-900">{activity.title}</h4>
              <p className="mt-1 text-sm leading-relaxed text-stone-600">{activity.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

function FoodPanel({ destination }: { destination: Destination }) {
  return (
    <div>
      <PanelHeading>{`What to eat in ${destination.name}`}</PanelHeading>
      <ul className="grid gap-4 sm:grid-cols-2">
        {destination.localFood.map((food) => (
          <li key={food.dish} className="rounded-lg border border-stone-200 bg-white p-5">
            <h4 className="font-serif text-xl italic text-stone-900">{food.dish}</h4>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">{food.description}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

const modalPattern = /\b(must not|mustn’t|must|shouldn’t|should|don’t have to|have to|has to)\b/gi

function highlightModals(text: string) {
  const parts = text.split(modalPattern)
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold text-emerald-900">
        {part}
      </strong>
    ) : (
      part
    ),
  )
}

function TipsPanel({ destination }: { destination: Destination }) {
  return (
    <div>
      <PanelHeading>Before you go</PanelHeading>
      <ul className="space-y-3">
        {destination.travelTips.map((tip) => (
          <li
            key={tip}
            className="flex gap-3 rounded-lg border border-stone-200 bg-white p-4 text-sm leading-relaxed text-stone-700"
          >
            <Lightbulb className="mt-0.5 size-4 shrink-0 text-emerald-800" aria-hidden="true" />
            <span>{highlightModals(tip)}</span>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-xs text-stone-500">
        Modal verbs of advice and obligation are highlighted in{' '}
        <strong className="font-semibold text-emerald-900">green</strong>.
      </p>
    </div>
  )
}
