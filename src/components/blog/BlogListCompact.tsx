'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Calendar, Clock, ArrowRight, Search, X, Check } from 'lucide-react'
import type { BlogPost, BlogCategory } from '@/types/blog'
import { getCategoryColor } from '@/types/blog'

interface BlogListCompactProps {
  initialPosts: BlogPost[]
}

const categoryEmojis: Record<BlogCategory, string> = {
  'Education': '📚',
  'Weight Loss': '⚖️',
  'Shopping': '🛒',
  'Recipes': '🍽️',
  'Nutrition': '🥗',
  'Exercise': '🏃',
  'Diet Plans': '📋',
  'Psychology': '🧠',
  'Health': '❤️',
  'Meal Planning': '📦',
  'Reviews': '⭐',
}

const trustBadges = [
  'UK-focused',
  'Evidence-informed',
  'Beginner friendly',
  'Weight loss & nutrition guides',
]

export default function BlogListCompact({ initialPosts }: BlogListCompactProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory | 'All'>('All')

  const availableCategories = useMemo(() => {
    const cats = new Set<BlogCategory>()
    initialPosts.forEach(post => cats.add(post.category))
    return ['All', ...Array.from(cats).sort()] as const
  }, [initialPosts])

  const filteredPosts = useMemo(() => {
    let posts = [...initialPosts]
    
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      posts = posts.filter(post =>
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.tags.some(tag => tag.toLowerCase().includes(query))
      )
    }
    
    if (selectedCategory !== 'All') {
      posts = posts.filter(post => post.category === selectedCategory)
    }
    
    return posts
  }, [initialPosts, searchQuery, selectedCategory])

  const featuredPost = useMemo(() => {
    return initialPosts.find(post => post.isFeatured) || initialPosts[0]
  }, [initialPosts])

  return (
    <>
      {/* Hero */}
      <section className="py-8 md:py-10 bg-brand-canvas">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-brand-near-black mb-3">
              Calorie & Nutrition Blog
            </h1>
            <p className="text-sm md:text-base text-brand-warm-dark mb-4">
              Simple, practical guides on calories, weight loss, nutrition, BMR, TDEE, and healthy eating for UK users.
            </p>
            
            {/* Trust badges */}
            <div className="flex flex-wrap justify-center gap-2 mb-6">
              {trustBadges.map((badge, index) => (
                <div key={index} className="flex items-center gap-1.5 text-xs text-brand-warm-dark bg-brand-light-surface px-2 py-1 rounded-pill">
                  <Check className="w-3 h-3 text-brand-dark-green" />
                  {badge}
                </div>
              ))}
            </div>

            {/* Search */}
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gray" />
              <input
                type="text"
                placeholder="Search calorie guides…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-10 py-2.5 text-sm rounded-lg border border-brand-warm-light bg-white focus:outline-none focus:border-brand-dark-green focus:ring-1 focus:ring-brand-dark-green/30"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 hover:bg-brand-light-surface rounded-full transition-colors"
                >
                  <X className="w-4 h-4 text-brand-gray" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-4 bg-brand-light-surface border-y border-brand-warm-light">
        <div className="container-custom">
          <div className="flex flex-wrap justify-center gap-2">
            {availableCategories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat as any)}
                className={`px-3 py-1.5 rounded-pill text-xs font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-brand-wise-green text-brand-dark-green'
                    : 'bg-white text-brand-warm-dark hover:bg-brand-light-mint'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Article */}
      {featuredPost && !searchQuery && selectedCategory === 'All' && (
        <section className="py-8 bg-brand-canvas">
          <div className="container-custom">
            <h2 className="text-xl font-bold text-brand-near-black mb-4">Featured Guide</h2>
            <Link href={`/blog/${featuredPost.slug}`} className="group">
              <div className="card hover:border-brand-wise-green transition-all overflow-hidden">
                <div className="md:flex">
                  <div className="md:w-2/5 relative h-48 md:h-auto bg-gradient-to-br from-brand-dark-green to-brand-near-black flex items-center justify-center">
                    {featuredPost.featuredImage && !featuredPost.featuredImage.includes('/images/blog/') ? (
                      <Image
                        src={featuredPost.featuredImage}
                        alt={featuredPost.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <span className="text-6xl">{categoryEmojis[featuredPost.category] || '📄'}</span>
                    )}
                  </div>
                  <div className="md:w-3/5 p-5">
                    <span className={`inline-block px-2 py-0.5 rounded-pill text-xs font-semibold mb-2 ${getCategoryColor(featuredPost.category)}`}>
                      {featuredPost.category}
                    </span>
                    <h3 className="text-xl font-bold text-brand-near-black mb-2 group-hover:text-brand-dark-green transition-colors">
                      {featuredPost.title}
                    </h3>
                    <p className="text-sm text-brand-warm-dark mb-3 line-clamp-2">
                      {featuredPost.excerpt}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-brand-gray mb-3">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {featuredPost.readTime}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {new Date(featuredPost.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-brand-dark-green font-semibold text-sm group-hover:gap-2 transition-all">
                      Read guide
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* Blog Grid */}
      <section className="py-8 bg-brand-light-surface">
        <div className="container-custom">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-bold text-brand-near-black">
              {searchQuery || selectedCategory !== 'All' ? 'Results' : 'All Guides'}
            </h2>
            <p className="text-sm text-brand-warm-dark">
              {filteredPosts.length} article{filteredPosts.length !== 1 ? 's' : ''}
            </p>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="text-center py-12 card">
              <div className="text-5xl mb-3">🔍</div>
              <h3 className="text-lg font-bold text-brand-near-black mb-2">No articles found</h3>
              <p className="text-sm text-brand-warm-dark mb-4">
                Try another category or search term.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('')
                  setSelectedCategory('All')
                }}
                className="text-sm text-brand-dark-green font-semibold hover:underline"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredPosts.map(post => (
                <Link key={post.slug} href={`/blog/${post.slug}`} className="group">
                  <article className="card hover:border-brand-wise-green transition-all overflow-hidden h-full flex flex-col">
                    <div className="relative h-40 bg-gradient-to-br from-brand-dark-green to-brand-near-black flex items-center justify-center">
                      {post.featuredImage && !post.featuredImage.includes('/images/blog/') ? (
                        <Image
                          src={post.featuredImage}
                          alt={post.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <span className="text-5xl">{categoryEmojis[post.category] || '📄'}</span>
                      )}
                      <div className="absolute top-2 left-2">
                        <span className={`px-2 py-0.5 rounded-pill text-xs font-semibold ${getCategoryColor(post.category)}`}>
                          {post.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-4 flex-1 flex flex-col">
                      <h3 className="text-base font-bold text-brand-near-black mb-2 group-hover:text-brand-dark-green transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-xs text-brand-warm-dark mb-3 line-clamp-2 flex-1">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between text-xs text-brand-gray">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {post.readTime}
                        </span>
                        <span className="text-brand-dark-green font-semibold group-hover:underline">
                          Read more →
                        </span>
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-8 bg-brand-canvas">
        <div className="container-custom">
          <div className="card p-6 text-center bg-brand-light-mint border-brand-wise-green">
            <h2 className="text-xl font-bold text-brand-near-black mb-2">
              Calculate your daily calories
            </h2>
            <p className="text-sm text-brand-warm-dark mb-4 max-w-xl mx-auto">
              Use our free UK calorie calculator to find your maintenance, weight loss, or muscle gain calories.
            </p>
            <Link
              href="/#calculator"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-brand-wise-green text-brand-dark-green text-sm font-semibold rounded-pill hover:scale-105 active:scale-95 transition-all shadow-md shadow-brand-wise-green/20"
            >
              Open calculator
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
