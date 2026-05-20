import Link from 'next/link'
import Image from 'next/image'
import { Calendar, Clock, ArrowLeft, Tag, User, Calculator } from 'lucide-react'
import type { BlogPost } from '@/types/blog'
import { getCategoryColor } from '@/types/blog'

interface ArticleHeaderProps {
  post: BlogPost
}

export function ArticleHeader({ post }: ArticleHeaderProps) {
  return (
    <header className="py-6 md:py-8 bg-brand-canvas border-b border-brand-warm-light">
      <div className="container-custom">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm text-brand-warm-dark hover:text-brand-dark-green transition-colors mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Blog
        </Link>

        <div className="max-w-3xl">
          <span className={`inline-block px-2 py-0.5 rounded-pill text-xs font-semibold mb-3 ${getCategoryColor(post.category)}`}>
            {post.category}
          </span>

          <h1 className="text-3xl md:text-4xl font-bold text-brand-near-black mb-3 leading-tight">
            {post.title}
          </h1>

          <p className="text-base text-brand-warm-dark mb-4 leading-relaxed">
            {post.excerpt}
          </p>

          <div className="flex flex-wrap items-center gap-3 text-xs text-brand-gray">
            <div className="flex items-center gap-1.5">
              <User className="w-3.5 h-3.5" />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString('en-GB', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </time>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              <span>{post.readTime}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

interface FeaturedImageProps {
  src: string
  alt: string
}

export function FeaturedImage({ src, alt }: FeaturedImageProps) {
  return (
    <div className="container-custom py-6">
      <div className="max-w-3xl mx-auto">
        <div className="relative h-64 md:h-80 rounded-lg overflow-hidden border border-brand-warm-light">
          <Image
            src={src}
            alt={alt}
            fill
            className="object-cover"
          />
        </div>
      </div>
    </div>
  )
}

interface ArticleContentProps {
  content: string
}

export function ArticleContent({ content }: ArticleContentProps) {
  return (
    <div className="container-custom py-6">
      <div className="max-w-3xl mx-auto">
        <div 
          className="article-content"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      </div>
    </div>
  )
}

interface ArticleTagsProps {
  tags: string[]
}

export function ArticleTags({ tags }: ArticleTagsProps) {
  if (!tags || tags.length === 0) return null

  return (
    <div className="container-custom py-6 border-t border-brand-warm-light">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-2 flex-wrap">
          <Tag className="w-4 h-4 text-brand-gray" />
          {tags.map(tag => (
            <span
              key={tag}
              className="px-2 py-0.5 bg-brand-light-mint text-brand-dark-green rounded-pill text-xs font-medium"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export function InlineCalculatorCTA() {
  return (
    <div className="my-8 p-5 bg-brand-light-mint border border-brand-wise-green rounded-lg">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 bg-brand-wise-green rounded-full flex items-center justify-center flex-shrink-0">
          <Calculator className="w-5 h-5 text-brand-dark-green" />
        </div>
        <div className="flex-1">
          <h3 className="text-base font-bold text-brand-near-black mb-1">
            Need your exact calorie target?
          </h3>
          <p className="text-sm text-brand-warm-dark mb-3">
            Use our free UK calorie calculator to estimate your maintenance, weight loss, or muscle gain calories.
          </p>
          <Link
            href="/#calculator"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-brand-wise-green text-brand-dark-green text-xs font-semibold rounded-pill hover:scale-105 active:scale-95 transition-all"
          >
            Calculate calories
          </Link>
        </div>
      </div>
    </div>
  )
}

interface RelatedPostsProps {
  posts: BlogPost[]
}

export function RelatedPosts({ posts }: RelatedPostsProps) {
  if (!posts || posts.length === 0) return null

  return (
    <section className="py-8 bg-brand-light-surface">
      <div className="container-custom">
        <h2 className="text-xl font-bold text-brand-near-black mb-5">Related Articles</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {posts.map(post => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="card hover:border-brand-wise-green transition-all p-4"
            >
              <span className={`inline-block px-2 py-0.5 rounded-pill text-xs font-semibold mb-2 ${getCategoryColor(post.category)}`}>
                {post.category}
              </span>
              <h3 className="text-sm font-bold text-brand-near-black mb-2 line-clamp-2 hover:text-brand-dark-green transition-colors">
                {post.title}
              </h3>
              <p className="text-xs text-brand-warm-dark line-clamp-2 mb-2">
                {post.excerpt}
              </p>
              <div className="flex items-center gap-1 text-xs text-brand-gray">
                <Clock className="w-3 h-3" />
                {post.readTime}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export function FinalBlogCTA() {
  return (
    <section className="py-8 bg-brand-near-black text-brand-canvas">
      <div className="container-custom text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-2">
          Calculate Your Daily Calories Now
        </h2>
        <p className="text-sm text-brand-light-mint mb-4 max-w-xl mx-auto">
          Get your personalized calorie target in seconds. Free, accurate, and NHS-aligned.
        </p>
        <Link
          href="/#calculator"
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-brand-wise-green text-brand-dark-green text-sm font-semibold rounded-pill hover:scale-105 active:scale-95 transition-all shadow-md shadow-brand-wise-green/20"
        >
          <Calculator className="w-4 h-4" />
          Start Calculator
        </Link>
      </div>
    </section>
  )
}
