import { Metadata } from 'next'
import Link from 'next/link'
import { Calendar, Clock, ArrowRight, BookOpen } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Nutrition & Weight Loss Blog',
  description: 'Expert articles on nutrition, weight loss, and healthy eating for UK residents. Evidence-based tips aligned with NHS guidelines.',
  alternates: {
    canonical: 'https://www.caloriecalculator.uk/blog/',
  },
}

const blogPosts = [
  {
    slug: 'bmr-vs-tdee-explained',
    title: 'BMR vs TDEE Explained: Understanding Your Calorie Needs',
    excerpt: 'Learn the difference between Basal Metabolic Rate and Total Daily Energy Expenditure, and why both matter for weight management.',
    category: 'Education',
    readTime: '5 min read',
    date: '2026-01-15',
    emoji: '📊',
  },
  {
    slug: 'nhs-12-week-weight-loss-plan',
    title: 'NHS 12-Week Weight Loss Plan: Complete Guide',
    excerpt: 'Everything you need to know about the NHS weight loss plan, including weekly goals, meal ideas, and exercise recommendations.',
    category: 'Weight Loss',
    readTime: '8 min read',
    date: '2026-01-10',
    emoji: '🏥',
  },
  {
    slug: 'low-calorie-shopping-list-uk',
    title: 'Low Calorie Shopping List UK: Budget-Friendly Guide',
    excerpt: 'Your ultimate guide to shopping for low-calorie foods in UK supermarkets without breaking the bank.',
    category: 'Shopping',
    readTime: '6 min read',
    date: '2026-01-05',
    emoji: '🛒',
  },
]

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section className="gradient-primary py-16 md:py-24">
        <div className="container-custom text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/90 text-sm font-medium mb-6">
            <BookOpen className="w-4 h-4" />
            Nutrition & Weight Loss
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our Blog
          </h1>
          <p className="text-lg text-primary-100 max-w-2xl mx-auto">
            Expert articles on nutrition, weight loss, and healthy eating for UK residents. 
            Evidence-based tips aligned with NHS guidelines.
          </p>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="section bg-slate-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="grid gap-6">
              {blogPosts.map((post, index) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group card p-6 md:p-8 card-hover flex flex-col md:flex-row gap-6"
                >
                  {/* Emoji/Image */}
                  <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl gradient-primary flex items-center justify-center text-3xl md:text-4xl flex-shrink-0">
                    {post.emoji}
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <span className="badge-primary">{post.category}</span>
                      <span className="text-sm text-slate-500 flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(post.date).toLocaleDateString('en-GB', { 
                          day: 'numeric', 
                          month: 'short', 
                          year: 'numeric' 
                        })}
                      </span>
                      <span className="text-sm text-slate-500 flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {post.readTime}
                      </span>
                    </div>
                    
                    <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-2 group-hover:text-primary-600 transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-slate-600 mb-4">
                      {post.excerpt}
                    </p>
                    
                    <span className="inline-flex items-center gap-2 text-primary-600 font-semibold group-hover:gap-3 transition-all">
                      Read article
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="container-custom text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
            Ready to Calculate Your Calories?
          </h2>
          <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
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
