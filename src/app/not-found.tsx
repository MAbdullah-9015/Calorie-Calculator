import type { Metadata } from 'next'
import Link from 'next/link'
import { Home, Calculator, BookOpen } from 'lucide-react'

export const metadata: Metadata = {
  title: '404 - Page Not Found | CalorieCalculator.uk',
  description: 'The page you are looking for does not exist.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 bg-brand-canvas">
      <div className="text-center max-w-xl mx-auto">
        <div className="mb-6">
          <div className="text-7xl mb-4">🔍</div>
          <h1 className="text-6xl md:text-7xl font-bold text-brand-wise-green mb-3">
            404
          </h1>
          <h2 className="text-2xl md:text-3xl font-bold text-brand-near-black mb-3">
            Page Not Found
          </h2>
          <p className="text-sm md:text-base text-brand-warm-dark mb-6">
            The page you're looking for may have moved or no longer exists.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 px-4 py-2 bg-brand-wise-green text-brand-dark-green text-sm font-semibold rounded-pill hover:scale-105 active:scale-95 transition-all shadow-md shadow-brand-wise-green/20"
          >
            <Home className="w-4 h-4" />
            Go to homepage
          </Link>
          <Link 
            href="/#calculator" 
            className="inline-flex items-center gap-2 px-4 py-2 bg-brand-light-surface text-brand-near-black text-sm font-semibold rounded-pill hover:bg-brand-light-mint transition-all"
          >
            <Calculator className="w-4 h-4" />
            Open calculator
          </Link>
          <Link 
            href="/blog" 
            className="inline-flex items-center gap-2 px-4 py-2 bg-brand-light-surface text-brand-near-black text-sm font-semibold rounded-pill hover:bg-brand-light-mint transition-all"
          >
            <BookOpen className="w-4 h-4" />
            Read blog
          </Link>
        </div>
      </div>
    </div>
  )
}
