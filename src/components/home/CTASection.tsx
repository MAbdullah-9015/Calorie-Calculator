import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function CTASection() {
  return (
    <section className="section bg-brand-near-black">
      <div className="container-custom text-center">
        <h2 className="font-display text-4xl md:text-5xl font-black leading-[0.9] text-brand-canvas mb-4">
          Ready to Calculate Your Calories?
        </h2>
        <p className="text-brand-light-mint mb-8 max-w-xl mx-auto">
          Get your personalized daily calorie target in seconds. Free, no sign-up required.
        </p>
        <Link href="#calculator" className="btn-primary">
          Calculate Now
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  )
}
