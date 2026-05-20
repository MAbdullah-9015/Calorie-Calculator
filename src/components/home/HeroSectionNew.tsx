'use client'

import { Check } from 'lucide-react'
import { Calculator } from '@/components/calculator/Calculator'

const trustBadges = [
  'UK-friendly units',
  'NHS-aligned guidance',
  'Free to use',
  'No sign-up required',
]

export function HeroSectionNew() {
  return (
    <section className="py-8 md:py-12 bg-brand-canvas">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left: Hero Content */}
          <div className="lg:pt-8">
            <div className="inline-flex items-center rounded-pill bg-brand-light-mint px-3 py-1 text-xs font-semibold text-brand-dark-green mb-4">
              NHS-aligned for UK users
            </div>

            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-black leading-tight text-brand-near-black mb-4">
              Free Calorie Calculator for UK Users
            </h1>

            <p className="text-base md:text-lg text-brand-warm-dark mb-6 max-w-xl">
              Calculate your daily calorie needs for weight loss, maintenance, or muscle gain using NHS-aligned guidelines with UK-friendly units.
            </p>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {trustBadges.map((badge, index) => (
                <div key={index} className="flex items-center gap-2 text-sm text-brand-warm-dark">
                  <div className="w-5 h-5 rounded-full bg-brand-light-mint flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-brand-dark-green" />
                  </div>
                  {badge}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Calculator */}
          <div className="lg:sticky lg:top-4">
            <Calculator />
          </div>
        </div>
      </div>
    </section>
  )
}
