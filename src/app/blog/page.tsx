import { Metadata } from 'next'
import BlogListClient from '@/components/blog/BlogListClient'
import { getPublishedPosts } from '@/lib/blogService'
import type { BlogPost } from '@/types/blog'

export const metadata: Metadata = {
  title: 'Nutrition & Weight Loss Blog',
  description: 'Expert articles on nutrition, weight loss, and healthy eating for UK residents. Evidence-based tips aligned with NHS guidelines.',
  alternates: {
    canonical: 'https://www.caloriecalculator.uk/blog/',
  },
  openGraph: {
    title: 'Nutrition & Weight Loss Blog | CalorieCalculator.uk',
    description: 'Expert articles on nutrition, weight loss, and healthy eating for UK residents. Evidence-based tips aligned with NHS guidelines.',
    url: 'https://www.caloriecalculator.uk/blog/',
    type: 'website',
  },
}

// Force dynamic rendering since we're using Firebase
export const dynamic = 'force-dynamic'
// Disable caching to always get fresh data
export const revalidate = 0

async function getPosts(): Promise<BlogPost[]> {
  try {
    const posts = await getPublishedPosts()
    return posts
  } catch (error) {
    console.error('Error fetching posts:', error)
    return []
  }
}

export default async function BlogPage() {
  const posts = await getPosts()
  return <BlogListClient initialPosts={posts} />
}
