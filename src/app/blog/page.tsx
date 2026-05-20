import { Metadata } from 'next'
import BlogListCompact from '@/components/blog/BlogListCompact'
import { getPublishedPosts } from '@/lib/blogService'
import type { BlogPost } from '@/types/blog'

export const metadata: Metadata = {
  title: 'Calorie & Nutrition Blog | CalorieCalculator.uk',
  description: 'Simple, practical guides on calories, weight loss, nutrition, BMR, TDEE, and healthy eating for UK users. Evidence-informed and beginner friendly.',
  alternates: {
    canonical: 'https://www.caloriecalculator.uk/blog',
  },
  openGraph: {
    title: 'Calorie & Nutrition Blog | CalorieCalculator.uk',
    description: 'Simple, practical guides on calories, weight loss, nutrition, BMR, TDEE, and healthy eating for UK users.',
    url: 'https://www.caloriecalculator.uk/blog',
    type: 'website',
  },
}

export const dynamic = 'force-dynamic'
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
  return <BlogListCompact initialPosts={posts} />
}
