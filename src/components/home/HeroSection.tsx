'use client'

import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'

const features = [
  'UK-friendly units (Stones/Lbs)',
  'NHS recommended guidelines',
  'Multiple BMR formulas',
  '100% free, no sign-up',
]

export function HeroSection() {
  return (
    <section className="py-16 md:py-24 bg-brand-canvas">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center">
          <p className="inline-flex items-center rounded-pill bg-brand-light-mint px-4 py-1 text-sm text-brand-dark-green mb-6">
            NHS-aligned for UK users
          </p>

          {/* Main Heading */}
          <h1 className="font-display text-5xl md:text-7xl font-black leading-[0.85] text-brand-near-black mb-6 tracking-tight">
            Free Calorie Calculator
            <span className="block text-brand-warm-dark mt-3">for UK Users</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg text-brand-warm-dark mb-8 max-w-2xl mx-auto">
            Calculate your daily calorie needs for weight loss, maintenance, or muscle gain. 
            NHS-aligned guidelines with UK-friendly units.
          </p>

          {/* Features */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-10">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-2 rounded-pill bg-brand-light-mint/60 px-3 py-1 text-sm text-brand-dark-green">
                <Check className="w-4 h-4 text-brand-dark-green" />
                {feature}
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="#calculator"
              className="btn-primary inline-flex items-center gap-2"
            >
              Calculate My Calories
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/blog"
              className="btn-secondary"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
