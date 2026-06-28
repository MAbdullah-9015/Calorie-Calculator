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
    <section id="calculator" className="py-8 md:py-12 bg-cursor-canvas">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left: Hero Content */}
          <div className="lg:pt-8">
            <div className="badge-primary mb-4">
              NHS-aligned for UK users
            </div>

            <h1 className="font-display text-4xl md:text-5xl lg:text-[72px] font-normal leading-tight text-cursor-ink mb-4 tracking-display-mega">
              Free Calorie Calculator for UK Users
            </h1>

            <p className="text-base md:text-lg text-cursor-body mb-6 max-w-xl leading-relaxed">
              Calculate your daily calorie needs for weight loss, maintenance, or muscle gain using NHS-aligned guidelines with UK-friendly units.
            </p>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {trustBadges.map((badge, index) => (
                <div key={index} className="flex items-center gap-2 text-sm text-cursor-body">
                  <div className="w-5 h-5 rounded-full bg-cursor-surface-strong flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-cursor-ink" />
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
