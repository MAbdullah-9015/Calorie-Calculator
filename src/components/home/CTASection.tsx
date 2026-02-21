import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'

export function CTASection() {
  return (
    <section className="section bg-charcoal-900 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-coral-400/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-lavender-400/10 rounded-full blur-3xl"></div>
      
      <div className="container-custom text-center relative">
        <div className="inline-flex items-center gap-2 bg-coral-400/20 px-4 py-2 rounded-full mb-6">
          <Sparkles className="w-4 h-4 text-coral-400" />
          <span className="text-sm font-medium text-coral-300">Start Your Journey Today</span>
        </div>
        
        <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">
          Ready to Calculate Your Calories?
        </h2>
        <p className="text-charcoal-400 mb-8 max-w-xl mx-auto text-lg">
          Get your personalized daily calorie target in seconds. Free, no sign-up required.
        </p>
        <Link href="#calculator" className="btn-primary text-base px-8 py-4 min-h-[56px]">
          Calculate Now
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </section>
  )
}
