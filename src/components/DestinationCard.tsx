import type { Ref } from 'react'
import { motion } from 'motion/react'
import { ArrowRight, MapPin } from 'lucide-react'
import type { Destination } from '../types/tourism'
import CategoryBadge from './CategoryBadge'
import SmartImage from './SmartImage'

interface DestinationCardProps {
  destination: Destination
  index: number
  onSelect: (destination: Destination, trigger: HTMLButtonElement) => void
  ref?: Ref<HTMLElement>
}

export default function DestinationCard({ destination, index, onSelect, ref }: DestinationCardProps) {
  return (
    <motion.article
      ref={ref}
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.35, delay: index * 0.05, ease: 'easeOut' }}
      className="group flex flex-col"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-stone-200">
        <SmartImage
          src={destination.imageUrl}
          alt={destination.name}
          fallbackLabel={destination.name}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col pt-5">
        <p className="flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-stone-500">
          <MapPin className="size-3.5 text-emerald-800" aria-hidden="true" />
          {destination.province}
        </p>
        <h3 className="mt-2 font-serif text-2xl leading-tight tracking-tight text-stone-900">
          {destination.name}
        </h3>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {destination.categories.map((c) => (
            <CategoryBadge key={c} category={c} />
          ))}
        </div>
        <p className="mt-4 flex-1 text-sm leading-relaxed text-stone-600">
          {destination.shortSummary}
        </p>
        <button
          type="button"
          onClick={(e) => onSelect(destination, e.currentTarget)}
          className="mt-5 inline-flex w-fit items-center gap-2 border-b border-stone-900 pb-0.5 text-sm font-medium text-stone-900 transition-colors hover:border-emerald-800 hover:text-emerald-800"
          aria-label={`View details about ${destination.name}`}
        >
          View Details
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </motion.article>
  )
}
