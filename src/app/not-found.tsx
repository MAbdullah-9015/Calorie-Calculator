import type { Metadata } from 'next'
import Link from 'next/link'
import { Home, Calculator } from 'lucide-react'

export const metadata: Metadata = {
  title: '404 - Page Not Found',
  description: 'The page you are looking for does not exist.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-8xl md:text-9xl font-bold text-brand-wise-green mb-4">
            404
          </h1>
          <h2 className="text-2xl md:text-3xl font-bold text-brand-near-black mb-4">
            Page Not Found
          </h2>
          <p className="text-lg text-brand-warm-dark mb-8">
            Sorry, we couldn&apos;t find the page you&apos;re looking for. 
            It may have been moved or deleted.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="btn-primary">
            <Home className="w-5 h-5" />
            Back to Homepage
          </Link>
          <Link href="/#calculator" className="btn-secondary">
            <Calculator className="w-5 h-5" />
            Use Calculator
          </Link>
        </div>
      </div>
    </div>
  )
}
