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
  { value: 'Education', label: 'Education', color: 'bg-cursor-surface-strong text-cursor-ink' },
  { value: 'Weight Loss', label: 'Weight Loss', color: 'bg-cursor-surface-strong text-cursor-ink' },
  { value: 'Shopping', label: 'Shopping', color: 'bg-cursor-surface-strong text-cursor-ink' },
  { value: 'Recipes', label: 'Recipes', color: 'bg-cursor-surface-strong text-cursor-ink' },
  { value: 'Nutrition', label: 'Nutrition', color: 'bg-cursor-surface-strong text-cursor-ink' },
  { value: 'Exercise', label: 'Exercise', color: 'bg-cursor-surface-strong text-cursor-ink' },
  { value: 'Diet Plans', label: 'Diet Plans', color: 'bg-cursor-surface-strong text-cursor-ink' },
  { value: 'Psychology', label: 'Psychology', color: 'bg-cursor-surface-strong text-cursor-ink' },
  { value: 'Health', label: 'Health', color: 'bg-cursor-surface-strong text-cursor-ink' },
  { value: 'Meal Planning', label: 'Meal Planning', color: 'bg-cursor-surface-strong text-cursor-ink' },
  { value: 'Reviews', label: 'Reviews', color: 'bg-cursor-surface-strong text-cursor-ink' },
]

export function getCategoryColor(category: BlogCategory): string {
  return BLOG_CATEGORIES.find(c => c.value === category)?.color || 'bg-cursor-surface-strong text-cursor-ink'
}
