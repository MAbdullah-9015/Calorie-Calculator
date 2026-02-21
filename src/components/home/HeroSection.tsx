'use client'

import Link from 'next/link'
import { ArrowRight, Check, Sparkles } from 'lucide-react'

const features = [
  'UK-friendly units (Stones/Lbs)',
  'NHS recommended guidelines',
  'Multiple BMR formulas',
  '100% free, no sign-up',
]

export function HeroSection() {
  return (
    <section className="py-12 md:py-20 bg-lime-200 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-10 right-10 w-64 h-64 bg-coral-300/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 left-10 w-48 h-48 bg-lavender-300/40 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/3 w-32 h-32 bg-sunshine-300/30 rounded-full blur-2xl"></div>
      
      <div className="container-custom relative">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full mb-6 shadow-sm">
            <Sparkles className="w-4 h-4 text-coral-500" />
            <span className="text-sm font-medium text-charcoal-700">Trusted by 100+ daily UK users</span>
          </div>

          {/* Main Heading - Fitcalo style */}
          <h1 className="text-4xl md:text-6xl font-bold text-charcoal-900 mb-6 tracking-tight">
            <span className="text-coral-500">Healthy</span> Eating.
            <span className="block mt-2">Simplified.</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-charcoal-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Calculate your daily calorie needs for weight loss, maintenance, or muscle gain. 
            NHS-aligned guidelines with UK-friendly units.
          </p>

          {/* Features - pill style */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-2 bg-white/70 backdrop-blur-sm px-4 py-2.5 rounded-full shadow-sm">
                <div className="w-5 h-5 bg-lime-400 rounded-full flex items-center justify-center">
                  <Check className="w-3 h-3 text-lime-800" />
                </div>
                <span className="text-sm font-medium text-charcoal-700">{feature}</span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="#calculator"
              className="btn-primary text-base px-8 py-4 min-h-[56px]"
            >
              Calculate My Calories
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/blog"
              className="btn-outline text-base px-8 py-4 min-h-[56px] bg-white/50"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
