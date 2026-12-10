export type RegionId = 'coast' | 'andes' | 'amazon' | 'galapagos'

export type Category = 'Adventure' | 'Culture' | 'Nature'

export type CategoryFilterValue = 'All' | Category

export interface Activity {
  title: string
  description: string
}

export interface LocalDish {
  dish: string
  description: string
}

export interface Destination {
  id: string
  name: string
  regionId: RegionId
  province: string
  altitudeOrClimate: string
  categories: Category[]
  shortSummary: string
  imageUrl: string
  /** Exactly two rich paragraphs of narrative text. */
  overview: [string, string]
  /** A short, grammar-rich sentence highlighted as cultural context. */
  culturalNote: string
  activities: Activity[]
  localFood: LocalDish[]
  travelTips: string[]
}

export interface RegionStat {
  value: string
  label: string
}

export interface Region {
  id: RegionId
  name: string
  tagline: string
  description: string
  climate: string
  geography: string
  highlightStat: RegionStat
}
