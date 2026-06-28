'use client'

import { BookOpen, ClipboardList, Scale, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'

export function WhatToDoNext() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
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
      <div className="mt-10 pt-10 border-t border-cursor-hairline">
        <h3 className="text-2xl sm:text-3xl font-normal text-cursor-ink mb-8 text-center tracking-display-lg">
          What to Do Next
        </h3>

        <div className="space-y-4 max-w-2xl mx-auto">
          {/* Card 1: Understand Your Result */}
          <Link
            href="/blog"
            className="group block bg-cursor-surface-card rounded-lg p-6 border border-cursor-hairline hover:border-cursor-primary transition-colors duration-200"
          >
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-cursor-surface-strong rounded-lg flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-7 h-7 text-cursor-ink" strokeWidth={2} />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-lg text-cursor-ink mb-2 group-hover:text-cursor-primary transition-colors flex items-center justify-between">
                  Understand Your Result
                  <ChevronRight className="w-5 h-5 text-cursor-muted group-hover:text-cursor-primary group-hover:translate-x-1 transition-all" />
                </h4>
                <p className="text-sm text-cursor-body leading-relaxed">
                  Learn what your calorie numbers mean and how to use them effectively for your goals.
                </p>
              </div>
            </div>
          </Link>

          {/* Card 2: Track Your Calories */}
          <div className="bg-cursor-canvas-soft rounded-lg p-6 border border-cursor-hairline">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-cursor-timeline-read/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <ClipboardList className="w-7 h-7 text-cursor-timeline-read" strokeWidth={2} />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-lg text-cursor-ink mb-2">
                  Track Your Calories
                </h4>
                <p className="text-sm text-cursor-body leading-relaxed mb-3">
                  Start tracking your daily intake to stay on target:
                </p>
                <ul className="text-sm text-cursor-body space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-cursor-primary font-medium mt-0.5">&bull;</span>
                    <span>Use a food diary or app like MyFitnessPal</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cursor-primary font-medium mt-0.5">&bull;</span>
                    <span>Weigh portions for accuracy</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cursor-primary font-medium mt-0.5">&bull;</span>
                    <span>Track consistently for 2-4 weeks</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Card 3: Calculate Your BMR */}
          <Link
            href="/bmr-calculator"
            className="group block bg-cursor-surface-card rounded-lg p-6 border border-cursor-hairline hover:border-cursor-primary transition-colors duration-200"
          >
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-cursor-timeline-edit/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Scale className="w-7 h-7 text-cursor-timeline-edit" strokeWidth={2} />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-lg text-cursor-ink mb-2 group-hover:text-cursor-primary transition-colors flex items-center justify-between">
                  Calculate Your BMR
                  <ChevronRight className="w-5 h-5 text-cursor-muted group-hover:text-cursor-primary group-hover:translate-x-1 transition-all" />
                </h4>
                <p className="text-sm text-cursor-body leading-relaxed">
                  Discover your Basal Metabolic Rate&mdash;the calories your body burns at complete rest.
                </p>
              </div>
            </div>
          </Link>
        </div>

        <p className="text-center text-sm text-cursor-body mt-8">
          Need help? Check our <Link href="/blog" className="text-cursor-primary hover:underline font-medium">blog</Link> for nutrition tips and weight loss guides.
        </p>
      </div>
    </div>
  )
}
