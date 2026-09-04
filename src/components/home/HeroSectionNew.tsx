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
    <section id="calculator" className="py-10 md:py-16 bg-cursor-canvas">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left: Hero Content */}
          <div className="lg:pt-6">
            <p className="flex items-center gap-2.5 text-sm font-medium text-cursor-primary mb-5">
              <span className="h-px w-8 bg-cursor-primary" aria-hidden="true" />
              NHS-aligned · Built for the UK
            </p>

            <h1 className="font-display text-4xl md:text-5xl lg:text-[56px] font-semibold leading-[1.08] text-cursor-ink mb-5 tracking-display-mega">
              Free calorie calculator for UK users
            </h1>

            <p className="text-base md:text-lg text-cursor-body mb-8 max-w-xl leading-relaxed">
              Know your daily calories for weight loss, maintenance, or muscle gain — using NHS-aligned guidance and familiar stones-and-pounds units.
            </p>

            {/* Trust Badges */}
            <ul className="flex flex-wrap gap-x-6 gap-y-2.5 mb-8">
              {trustBadges.map((badge) => (
                <li key={badge} className="flex items-center gap-1.5 text-sm text-cursor-body">
                  <Check className="w-4 h-4 text-cursor-success" strokeWidth={2.5} />
                  {badge}
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Calculator */}
          <div className="lg:sticky lg:top-24">
            <Calculator />
          </div>
        </div>
      </div>
    </section>
  )
}
