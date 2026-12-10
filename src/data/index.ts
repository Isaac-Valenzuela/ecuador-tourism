import type { Category, CategoryFilterValue, Destination, RegionId } from '../types/tourism'
import { amazonDestinations } from './amazon'
import { andesDestinations } from './andes'
import { coastDestinations } from './coast'
import { galapagosDestinations } from './galapagos'

export { regions } from './regions'
export { heroImage } from './images'
export { aboutFacts, heroFacts, grammarFocus } from './about'

export const destinationsByRegion: Record<RegionId, Destination[]> = {
  coast: coastDestinations,
  andes: andesDestinations,
  amazon: amazonDestinations,
  galapagos: galapagosDestinations,
}

export const allDestinations: Destination[] = Object.values(destinationsByRegion).flat()

export const categories: Category[] = ['Adventure', 'Culture', 'Nature']

export const categoryFilters: CategoryFilterValue[] = ['All', ...categories]

export function filterDestinations(
  regionId: RegionId,
  category: CategoryFilterValue,
): Destination[] {
  const list = destinationsByRegion[regionId]
  return category === 'All' ? list : list.filter((d) => d.categories.includes(category))
}
