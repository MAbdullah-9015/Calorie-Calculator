import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function CTASection() {
  return (
    <section className="section bg-gray-900">
      <div className="container-custom text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
          Ready to Calculate Your Calories?
        </h2>
        <p className="text-gray-400 mb-8 max-w-xl mx-auto">
          Get your personalized daily calorie target in seconds. Free, no sign-up required.
        </p>
        <Link href="#calculator" className="inline-flex items-center gap-2 bg-white text-gray-900 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors">
          Calculate Now
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  )
}
