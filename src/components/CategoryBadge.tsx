import type { Category } from '../types/tourism'

const styles: Record<Category, string> = {
  Adventure: 'border-amber-300/70 bg-amber-50 text-amber-900',
  Culture: 'border-stone-300 bg-stone-100 text-stone-700',
  Nature: 'border-emerald-300/70 bg-emerald-50 text-emerald-900',
}

export default function CategoryBadge({ category }: { category: Category }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider ${styles[category]}`}
    >
      {category}
    </span>
  )
}
