'use client'

import { BookOpen, ClipboardList, Scale, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'

export function WhatToDoNext() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Trigger fade-in animation after component mounts
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 300)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div
      className={`transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      <div className="mt-10 pt-10 border-t-2 border-brand-warm-light">
        <h3 className="text-2xl sm:text-3xl font-black text-brand-near-black mb-8 text-center">
          What to Do Next
        </h3>

        <div className="space-y-4 max-w-2xl mx-auto">
          {/* Card 1: Understand Your Result - Clickable */}
          <Link
            href="/blog"
            className="group block bg-white rounded-xl p-6 border-2 border-brand-warm-light hover:border-brand-wise-green hover:shadow-lg transition-all duration-200"
          >
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-brand-wise-green rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-200">
                <BookOpen className="w-7 h-7 text-brand-dark-green" strokeWidth={2.5} />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-lg text-brand-near-black mb-2 group-hover:text-brand-dark-green transition-colors flex items-center justify-between">
                  Understand Your Result
                  <ChevronRight className="w-5 h-5 text-brand-gray group-hover:text-brand-dark-green group-hover:translate-x-1 transition-all" />
                </h4>
                <p className="text-sm text-brand-warm-dark leading-relaxed">
                  Learn what your calorie numbers mean and how to use them effectively for your goals.
                </p>
              </div>
            </div>
          </Link>

          {/* Card 2: Track Your Calories - Non-clickable */}
          <div className="bg-brand-light-surface rounded-xl p-6 border-2 border-brand-warm-light">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <ClipboardList className="w-7 h-7 text-blue-600" strokeWidth={2.5} />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-lg text-brand-near-black mb-2">
                  Track Your Calories
                </h4>
                <p className="text-sm text-brand-warm-dark leading-relaxed mb-3">
                  Start tracking your daily intake to stay on target:
                </p>
                <ul className="text-sm text-brand-warm-dark space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold mt-0.5">•</span>
                    <span>Use a food diary or app like MyFitnessPal</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold mt-0.5">•</span>
                    <span>Weigh portions for accuracy</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold mt-0.5">•</span>
                    <span>Track consistently for 2-4 weeks</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Card 3: Calculate Your BMR - Clickable */}
          <Link
            href="/bmr-calculator"
            className="group block bg-white rounded-xl p-6 border-2 border-brand-warm-light hover:border-brand-wise-green hover:shadow-lg transition-all duration-200"
          >
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-200">
                <Scale className="w-7 h-7 text-purple-600" strokeWidth={2.5} />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-lg text-brand-near-black mb-2 group-hover:text-brand-dark-green transition-colors flex items-center justify-between">
                  Calculate Your BMR
                  <ChevronRight className="w-5 h-5 text-brand-gray group-hover:text-brand-dark-green group-hover:translate-x-1 transition-all" />
                </h4>
                <p className="text-sm text-brand-warm-dark leading-relaxed">
                  Discover your Basal Metabolic Rate—the calories your body burns at complete rest.
                </p>
              </div>
            </div>
          </Link>
        </div>

        <p className="text-center text-sm text-brand-warm-dark mt-8">
          Need help? Check our <Link href="/blog" className="text-brand-dark-green hover:text-brand-wise-green font-bold hover:underline">blog</Link> for nutrition tips and weight loss guides.
        </p>
      </div>
    </div>
  )
}
