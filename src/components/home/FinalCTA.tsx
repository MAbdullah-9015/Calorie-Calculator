import Link from 'next/link'
import { Calculator } from 'lucide-react'

export function FinalCTA() {
  return (
    <section className="py-20 md:py-24 bg-cursor-canvas">
      <div className="container-custom text-center">
        <h2 className="font-display text-3xl md:text-4xl font-medium text-cursor-ink mb-3 tracking-display-lg">
          Calculate your daily calories now
        </h2>
        <p className="text-cursor-body mb-8 max-w-xl mx-auto">
          Get your personalized calorie target in seconds. Free, accurate, and NHS-aligned.
        </p>
        <Link
          href="#calculator"
          className="btn-primary px-6 py-3"
        >
          <Calculator className="w-4 h-4" />
          Start Calculator
        </Link>
      </div>
    </section>
  )
}
