import { motion } from 'motion/react'
import type { CategoryFilterValue } from '../types/tourism'

interface CategoryFilterProps {
  options: CategoryFilterValue[]
  active: CategoryFilterValue
  counts: Record<CategoryFilterValue, number>
  onChange: (value: CategoryFilterValue) => void
}

export default function CategoryFilter({ options, active, counts, onChange }: CategoryFilterProps) {
  return (
    <div
      role="group"
      aria-label="Filter destinations by category"
      className="inline-flex flex-wrap gap-1 rounded-full border border-stone-200 bg-white p-1"
    >
      {options.map((option) => {
        const selected = option === active
        return (
          <button
            key={option}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option)}
            className={`relative rounded-full px-4 py-1.5 text-sm transition-colors ${
              selected ? 'text-stone-50' : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            {selected && (
              <motion.span
                layoutId="category-filter-indicator"
                className="absolute inset-0 rounded-full bg-stone-900"
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
              />
            )}
            <span className="relative">
              {option}
              <span className="ml-1.5 text-xs text-stone-400">
                {counts[option]}
              </span>
            </span>
          </button>
        )
      })}
    </div>
  )
}
