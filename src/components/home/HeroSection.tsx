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
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center">
          {/* Main Heading */}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
            Free Calorie Calculator
            <span className="block text-gray-500 mt-2">for UK Users</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Calculate your daily calorie needs for weight loss, maintenance, or muscle gain. 
            NHS-aligned guidelines with UK-friendly units.
          </p>

          {/* Features */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-10">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-2 text-sm text-gray-600">
                <Check className="w-4 h-4 text-green-600" />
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
              className="btn-outline"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
