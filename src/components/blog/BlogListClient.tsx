'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Calendar, Clock, ArrowRight, Search, X, Filter, Sparkles } from 'lucide-react'
import type { BlogPost, BlogCategory } from '@/types/blog'
import { getCategoryColor } from '@/types/blog'

interface BlogListClientProps {
  initialPosts: BlogPost[]
}

// Category-specific placeholder images using emojis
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

export default function BlogListClient({ initialPosts }: BlogListClientProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory | ''>('')
  const [showFilters, setShowFilters] = useState(false)

  // Get unique categories from posts
  const availableCategories = useMemo(() => {
    const cats = new Set<BlogCategory>()
    initialPosts.forEach(post => cats.add(post.category))
    return Array.from(cats).sort()
  }, [initialPosts])

  // Filter posts based on search and category
  const filteredPosts = useMemo(() => {
    let posts = [...initialPosts]
    
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      posts = posts.filter(post =>
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.tags.some(tag => tag.toLowerCase().includes(query)) ||
        post.category.toLowerCase().includes(query)
      )
    }
    
    if (selectedCategory) {
      posts = posts.filter(post => post.category === selectedCategory)
    }
    
    return posts
  }, [initialPosts, searchQuery, selectedCategory])

  // Get featured posts
  const featuredPosts = useMemo(() => {
    return initialPosts.filter(post => post.isFeatured).slice(0, 3)
  }, [initialPosts])

  const clearFilters = () => {
    setSearchQuery('')
    setSelectedCategory('')
  }

  const hasActiveFilters = searchQuery || selectedCategory

  return (
    <>
      {/* Hero Section */}
      <section className="page-hero">
        <div className="container-custom text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-light-mint rounded-pill text-brand-dark-green text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            {initialPosts.length} Expert Articles
          </div>
          <h1 className="font-display text-5xl md:text-7xl font-black leading-[0.85] text-brand-canvas mb-6 tracking-tight">
            Nutrition & Weight Loss Blog
          </h1>
          <p className="text-xl md:text-2xl text-brand-light-mint max-w-3xl mx-auto leading-relaxed mb-8">
            Expert articles on nutrition, weight loss, and healthy eating for UK residents. 
            Evidence-based tips aligned with NHS guidelines.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-gray" />
              <input
                type="text"
                placeholder="Search articles by topic, title, or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-12 py-4 rounded-card bg-brand-canvas text-brand-near-black placeholder-brand-gray shadow-ring focus:outline-none focus:ring-2 focus:ring-brand-wise-green/40 text-lg"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-brand-light-mint rounded-pill transition-colors"
                >
                  <X className="w-5 h-5 text-brand-gray" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Category Filters */}
      <section className="bg-brand-canvas border-b border-brand-warm-dark/20 sticky top-16 z-40 shadow-ring">
        <div className="container-custom py-4">
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-pill border transition-all ${
                showFilters ? 'bg-brand-light-mint border-brand-wise-green text-brand-dark-green' : 'border-brand-warm-dark/20 text-brand-warm-dark hover:border-brand-wise-green'
              }`}
            >
              <Filter className="w-4 h-4" />
              Filters
            </button>
            
            <div className="hidden md:flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedCategory('')}
                  className={`px-4 py-2 rounded-pill text-sm font-medium transition-all ${
                    !selectedCategory
                      ? 'bg-brand-wise-green text-brand-dark-green'
                      : 'bg-brand-light-mint text-brand-warm-dark hover:bg-brand-pastel-green'
                  }`}
                >
                  All Articles
              </button>
              {availableCategories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(selectedCategory === cat ? '' : cat)}
                  className={`px-4 py-2 rounded-pill text-sm font-medium transition-all ${
                    selectedCategory === cat
                      ? 'bg-brand-wise-green text-brand-dark-green'
                      : 'bg-brand-light-mint text-brand-warm-dark hover:bg-brand-pastel-green'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="ml-auto text-sm text-brand-dark-green hover:underline font-medium"
              >
                Clear All
              </button>
            )}
          </div>

          {/* Mobile Filters Dropdown */}
          {showFilters && (
            <div className="md:hidden mt-4 pt-4 border-t border-brand-warm-dark/20">
              <p className="text-sm font-medium text-brand-warm-dark mb-3">Categories</p>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedCategory('')}
                  className={`px-3 py-1.5 rounded-pill text-sm font-medium transition-all ${
                    !selectedCategory
                      ? 'bg-brand-wise-green text-brand-dark-green'
                      : 'bg-brand-light-mint text-brand-warm-dark'
                  }`}
                >
                  All
                </button>
                {availableCategories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(selectedCategory === cat ? '' : cat)}
                    className={`px-3 py-1.5 rounded-pill text-sm font-medium transition-all ${
                      selectedCategory === cat
                        ? 'bg-brand-wise-green text-brand-dark-green'
                        : 'bg-brand-light-mint text-brand-warm-dark'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Featured Posts Section - Only show when no filters active */}
      {!hasActiveFilters && featuredPosts.length > 0 && (
        <section className="py-12 bg-gradient-to-b from-brand-light-surface to-brand-canvas">
          <div className="container-custom">
            <div className="flex items-center gap-2 mb-8">
              <Sparkles className="w-5 h-5 text-brand-dark-green" />
              <h2 className="font-display text-4xl md:text-5xl font-black leading-[0.9] text-brand-near-black">Featured Articles</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {featuredPosts.map(post => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group"
                >
                  <article className="card card-hover overflow-hidden h-full flex flex-col">
                    <div className="relative h-48 bg-gradient-to-br from-brand-dark-green to-brand-near-black flex items-center justify-center overflow-hidden">
                      {post.featuredImage && !post.featuredImage.includes('/images/blog/') ? (
                        <Image
                          src={post.featuredImage}
                          alt={post.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <span className="text-7xl group-hover:scale-110 transition-transform duration-300">
                          {categoryEmojis[post.category] || '📄'}
                        </span>
                      )}
                      <div className="absolute top-3 left-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(post.category)}`}>
                          {post.category}
                        </span>
                      </div>
                      <div className="absolute top-3 right-3">
                        <span className="px-2 py-1 rounded-pill text-xs font-semibold bg-brand-wise-green text-brand-dark-green">
                          Featured
                        </span>
                      </div>
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <h3 className="text-lg font-bold text-brand-near-black mb-2 group-hover:text-brand-dark-green transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-brand-warm-dark text-sm mb-4 line-clamp-2 flex-1">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between text-sm text-brand-gray">
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {post.readTime}
                        </span>
                        <span className="text-brand-dark-green font-medium group-hover:underline">
                          Read more →
                        </span>
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Blog Posts */}
      <section className="py-12 bg-brand-light-surface">
        <div className="container-custom">
          {/* Results Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-display text-4xl md:text-5xl font-black leading-[0.9] text-brand-near-black">
                {hasActiveFilters ? 'Search Results' : 'All Articles'}
              </h2>
              <p className="text-brand-warm-dark mt-1">
                {filteredPosts.length} article{filteredPosts.length !== 1 ? 's' : ''} 
                {selectedCategory && ` in ${selectedCategory}`}
                {searchQuery && ` matching "${searchQuery}"`}
              </p>
            </div>
          </div>

          {/* No Results */}
          {filteredPosts.length === 0 && (
            <div className="text-center py-16 card">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-bold text-brand-near-black mb-2">No articles found</h3>
              <p className="text-brand-warm-dark mb-6">
                Try adjusting your search or filters to find what you&apos;re looking for.
              </p>
              <button
                onClick={clearFilters}
                className="btn-primary"
              >
                Clear Filters
              </button>
            </div>
          )}

          {/* Posts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <div key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="group">
                  <article className="card card-hover overflow-hidden h-full flex flex-col">
                    <div className="relative h-44 bg-gradient-to-br from-brand-light-surface to-brand-light-mint flex items-center justify-center overflow-hidden">
                      {post.featuredImage && !post.featuredImage.includes('/images/blog/') ? (
                        <Image
                          src={post.featuredImage}
                          alt={post.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-brand-dark-green to-brand-near-black flex items-center justify-center">
                          <span className="text-6xl group-hover:scale-110 transition-transform duration-300">
                            {categoryEmojis[post.category] || '📄'}
                          </span>
                        </div>
                      )}
                      <div className="absolute top-3 left-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(post.category)}`}>
                          {post.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <div className="flex items-center gap-3 text-sm text-brand-gray mb-3">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(post.date).toLocaleDateString('en-GB', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {post.readTime}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-brand-near-black mb-2 group-hover:text-brand-dark-green transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-brand-warm-dark text-sm mb-4 line-clamp-2 flex-1">
                        {post.excerpt}
                      </p>
                      <span className="inline-flex items-center gap-2 text-brand-dark-green font-semibold text-sm group-hover:gap-3 transition-all">
                        Read article
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </article>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-brand-canvas">
        <div className="container-custom text-center">
          <h2 className="font-display text-4xl md:text-5xl font-black leading-[0.9] text-brand-near-black mb-4">
            Ready to Calculate Your Calories?
          </h2>
          <p className="text-brand-warm-dark mb-6 max-w-2xl mx-auto">
            Use our free NHS-aligned calorie calculator to find your personalised daily targets.
          </p>
          <Link href="/#calculator" className="btn-primary">
            Try Our Calculator
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  )
}
