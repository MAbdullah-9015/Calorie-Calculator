import Link from 'next/link'
import { Calculator } from 'lucide-react'

export function FinalCTA() {
  return (
    <section className="py-10 md:py-12 bg-brand-near-black">
      <div className="container-custom text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-brand-canvas mb-3">
          Calculate Your Daily Calories Now
        </h2>
        <p className="text-brand-light-mint mb-6 max-w-xl mx-auto text-sm">
          Get your personalized calorie target in seconds. Free, accurate, and NHS-aligned.
        </p>
        <Link 
          href="#calculator" 
          className="inline-flex items-center gap-2 px-6 py-3 bg-brand-wise-green text-brand-dark-green font-semibold rounded-pill hover:scale-105 active:scale-95 transition-all duration-200"
        >
          <Calculator className="w-4 h-4" />
          Start Calculator
        </Link>
      </div>
    </section>
  )
}
