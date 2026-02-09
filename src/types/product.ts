export interface Product {
  id: string
  title: string
  description: string
  imageUrl: string
  amazonUrl: string
  price: string
  category: ProductCategory
  badge?: string // e.g. "Best Seller", "Our Pick", "Great Value"
  rating?: number // 1-5
  placement: ProductPlacement[]
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export type ProductCategory =
  | 'kitchen-scales'
  | 'meal-prep'
  | 'protein-supplements'
  | 'fitness-trackers'
  | 'exercise-equipment'
  | 'cookbooks'
  | 'water-bottles'
  | 'food-storage'
  | 'blenders'
  | 'resistance-bands'
  | 'yoga-mats'
  | 'supplements'
  | 'other'

export type ProductPlacement =
  | 'after-calculator'
  | 'homepage-banner'
  | 'blog-sidebar'
  | 'blog-bottom'
  | 'blog-listing'
  | 'all'

export const PRODUCT_CATEGORIES: { value: ProductCategory; label: string }[] = [
  { value: 'kitchen-scales', label: 'Kitchen Scales' },
  { value: 'meal-prep', label: 'Meal Prep Containers' },
  { value: 'protein-supplements', label: 'Protein & Supplements' },
  { value: 'fitness-trackers', label: 'Fitness Trackers' },
  { value: 'exercise-equipment', label: 'Exercise Equipment' },
  { value: 'cookbooks', label: 'Cookbooks' },
  { value: 'water-bottles', label: 'Water Bottles' },
  { value: 'food-storage', label: 'Food Storage' },
  { value: 'blenders', label: 'Blenders & Mixers' },
  { value: 'resistance-bands', label: 'Resistance Bands' },
  { value: 'yoga-mats', label: 'Yoga Mats' },
  { value: 'supplements', label: 'Vitamins & Supplements' },
  { value: 'other', label: 'Other' },
]

export const PRODUCT_PLACEMENTS: { value: ProductPlacement; label: string }[] = [
  { value: 'after-calculator', label: 'After Calculator Results' },
  { value: 'homepage-banner', label: 'Homepage Banner' },
  { value: 'blog-sidebar', label: 'Blog Post Sidebar' },
  { value: 'blog-bottom', label: 'Blog Post Bottom' },
  { value: 'blog-listing', label: 'Blog Listing Page' },
  { value: 'all', label: 'Show Everywhere' },
]
