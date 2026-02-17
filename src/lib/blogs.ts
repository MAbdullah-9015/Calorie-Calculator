import type { BlogPost, BlogCategory } from '@/types/blog'
import blogsData from '@/data/blogs.json'

export function getAllPosts(): BlogPost[] {
  return blogsData.posts as BlogPost[]
}

export function getPublishedPosts(): BlogPost[] {
  return getAllPosts()
    .filter(post => post.isPublished)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getFeaturedPosts(): BlogPost[] {
  return getPublishedPosts().filter(post => post.isFeatured)
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return getAllPosts().find(post => post.slug === slug)
}

export function getPostsByCategory(category: BlogCategory): BlogPost[] {
  return getPublishedPosts().filter(post => post.category === category)
}

export function searchPosts(query: string): BlogPost[] {
  const lowercaseQuery = query.toLowerCase()
  return getPublishedPosts().filter(post => 
    post.title.toLowerCase().includes(lowercaseQuery) ||
    post.excerpt.toLowerCase().includes(lowercaseQuery) ||
    post.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery)) ||
    post.category.toLowerCase().includes(lowercaseQuery)
  )
}

export function getRelatedPosts(currentSlug: string, limit: number = 3): BlogPost[] {
  const currentPost = getPostBySlug(currentSlug)
  if (!currentPost) return []
  
  return getPublishedPosts()
    .filter(post => post.slug !== currentSlug)
    .filter(post => 
      post.category === currentPost.category ||
      post.tags.some(tag => currentPost.tags.includes(tag))
    )
    .slice(0, limit)
}

export function getAllCategories(): BlogCategory[] {
  const categories = new Set<BlogCategory>()
  getAllPosts().forEach(post => categories.add(post.category))
  return Array.from(categories)
}

export function getPostCount(): number {
  return getPublishedPosts().length
}
