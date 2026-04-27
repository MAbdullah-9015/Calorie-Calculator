export interface BlogPost {
  id: string
  slug: string
  title: string
  excerpt: string
  content?: string // Full content for dynamic posts
  category: BlogCategory
  readTime: string
  date: string
  featuredImage: string
  author: string
  tags: string[]
  isPublished: boolean
  isFeatured: boolean
  metaTitle?: string
  metaDescription?: string
  createdAt: string
  updatedAt: string
}

export type BlogCategory =
  | 'Education'
  | 'Weight Loss'
  | 'Shopping'
  | 'Recipes'
  | 'Nutrition'
  | 'Exercise'
  | 'Diet Plans'
  | 'Psychology'
  | 'Health'
  | 'Meal Planning'
  | 'Reviews'

export const BLOG_CATEGORIES: { value: BlogCategory; label: string; color: string }[] = [
  { value: 'Education', label: 'Education', color: 'bg-brand-light-mint text-brand-dark-green' },
  { value: 'Weight Loss', label: 'Weight Loss', color: 'bg-brand-light-mint text-brand-dark-green' },
  { value: 'Shopping', label: 'Shopping', color: 'bg-brand-light-mint text-brand-dark-green' },
  { value: 'Recipes', label: 'Recipes', color: 'bg-brand-light-mint text-brand-dark-green' },
  { value: 'Nutrition', label: 'Nutrition', color: 'bg-brand-light-mint text-brand-dark-green' },
  { value: 'Exercise', label: 'Exercise', color: 'bg-brand-light-mint text-brand-dark-green' },
  { value: 'Diet Plans', label: 'Diet Plans', color: 'bg-brand-light-mint text-brand-dark-green' },
  { value: 'Psychology', label: 'Psychology', color: 'bg-brand-light-mint text-brand-dark-green' },
  { value: 'Health', label: 'Health', color: 'bg-brand-light-mint text-brand-dark-green' },
  { value: 'Meal Planning', label: 'Meal Planning', color: 'bg-brand-light-mint text-brand-dark-green' },
  { value: 'Reviews', label: 'Reviews', color: 'bg-brand-light-mint text-brand-dark-green' },
]

export function getCategoryColor(category: BlogCategory): string {
  return BLOG_CATEGORIES.find(c => c.value === category)?.color || 'bg-brand-light-mint text-brand-dark-green'
}
