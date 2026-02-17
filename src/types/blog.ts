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
  { value: 'Education', label: 'Education', color: 'bg-blue-100 text-blue-700' },
  { value: 'Weight Loss', label: 'Weight Loss', color: 'bg-emerald-100 text-emerald-700' },
  { value: 'Shopping', label: 'Shopping', color: 'bg-purple-100 text-purple-700' },
  { value: 'Recipes', label: 'Recipes', color: 'bg-orange-100 text-orange-700' },
  { value: 'Nutrition', label: 'Nutrition', color: 'bg-green-100 text-green-700' },
  { value: 'Exercise', label: 'Exercise', color: 'bg-red-100 text-red-700' },
  { value: 'Diet Plans', label: 'Diet Plans', color: 'bg-indigo-100 text-indigo-700' },
  { value: 'Psychology', label: 'Psychology', color: 'bg-pink-100 text-pink-700' },
  { value: 'Health', label: 'Health', color: 'bg-teal-100 text-teal-700' },
  { value: 'Meal Planning', label: 'Meal Planning', color: 'bg-amber-100 text-amber-700' },
  { value: 'Reviews', label: 'Reviews', color: 'bg-cyan-100 text-cyan-700' },
]

export function getCategoryColor(category: BlogCategory): string {
  return BLOG_CATEGORIES.find(c => c.value === category)?.color || 'bg-gray-100 text-gray-700'
}
