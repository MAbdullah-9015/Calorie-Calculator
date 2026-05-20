'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const formulas = [
  {
    name: 'Mifflin-St Jeor',
    badge: 'Recommended',
    description: 'Most accurate for modern populations. Developed in 1990.',
    formulaMen: '(10 × weight kg) + (6.25 × height cm) - (5 × age) + 5',
    formulaWomen: '(10 × weight kg) + (6.25 × height cm) - (5 × age) - 161',
  },
  {
    name: 'Harris-Benedict',
    badge: 'Classic',
    description: 'Traditional formula, revised in 1984 for better accuracy.',
    formulaMen: '88.362 + (13.397 × weight kg) + (4.799 × height cm) - (5.677 × age)',
    formulaWomen: '447.593 + (9.247 × weight kg) + (3.098 × height cm) - (4.330 × age)',
  },
  {
    name: 'Katch-McArdle',
    badge: 'Advanced',
    description: 'Uses lean body mass. Requires body fat percentage.',
    formulaMen: '370 + (21.6 × lean body mass kg)',
    formulaWomen: '370 + (21.6 × lean body mass kg)',
  },
]

export function FormulasAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="py-8 md:py-10 bg-brand-canvas">
      <div className="container-custom">
        <h2 className="text-2xl md:text-3xl font-bold text-brand-near-black mb-2 text-center">
          BMR Formulas Explained
        </h2>
        <p className="text-sm text-brand-warm-dark mb-6 text-center">Choose the right formula for your calculation</p>

        <div className="max-w-3xl mx-auto space-y-3">
          {formulas.map((formula, index) => (
            <div key={index} className="border border-brand-warm-light rounded-lg overflow-hidden bg-brand-canvas">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-4 text-left hover:bg-brand-light-surface/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-brand-near-black">{formula.name}</span>
                  <span className="text-xs px-2 py-0.5 rounded-pill bg-brand-light-mint text-brand-dark-green font-medium">
                    {formula.badge}
                  </span>
                </div>
                <ChevronDown className={cn(
                  "w-5 h-5 text-brand-gray transition-transform",
                  openIndex === index && "rotate-180"
                )} />
              </button>
              {openIndex === index && (
                <div className="px-4 pb-4 border-t border-brand-warm-light bg-brand-light-surface/30">
                  <p className="text-sm text-brand-warm-dark mb-3 mt-3">{formula.description}</p>
                  <div className="space-y-2">
                    <div className="bg-brand-canvas p-3 rounded-lg border border-brand-warm-light">
                      <p className="text-xs text-brand-warm-dark mb-1 font-medium">Men:</p>
                      <code className="text-xs text-brand-dark-green">{formula.formulaMen}</code>
                    </div>
                    <div className="bg-brand-canvas p-3 rounded-lg border border-brand-warm-light">
                      <p className="text-xs text-brand-warm-dark mb-1 font-medium">Women:</p>
                      <code className="text-xs text-brand-dark-green">{formula.formulaWomen}</code>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
