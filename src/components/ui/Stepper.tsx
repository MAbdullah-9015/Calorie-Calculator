'use client'

import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Step {
  number: number
  label: string
  icon: React.ComponentType<{ className?: string }>
}

interface StepperProps {
  steps: Step[]
  currentStep: number
  completed?: boolean
}

export function Stepper({ steps, currentStep, completed = false }: StepperProps) {
  return (
    <div className="w-full mb-10 sm:mb-12">
      <div className="flex items-center justify-center relative max-w-xl mx-auto">
        {steps.map((step, index) => {
          const Icon = step.icon
          const isActive = currentStep === step.number
          const isCompleted = currentStep > step.number || completed
          const isLast = index === steps.length - 1

          return (
            <div key={step.number} className="flex items-center flex-1">
              {/* Step circle */}
              <div className="relative flex flex-col items-center w-full">
                <div
                  className={cn(
                    'w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center transition-all duration-300 border-3 relative z-10 shadow-md',
                    isCompleted
                      ? 'bg-brand-wise-green border-brand-wise-green scale-100'
                      : isActive
                      ? 'bg-white border-brand-wise-green scale-110 shadow-lg shadow-brand-wise-green/30'
                      : 'bg-white border-brand-warm-light scale-100'
                  )}
                >
                  {isCompleted ? (
                    <Check className="w-7 h-7 sm:w-8 sm:h-8 text-brand-dark-green" strokeWidth={3} />
                  ) : (
                    <Icon
                      className={cn(
                        'w-6 h-6 sm:w-7 sm:h-7',
                        isActive ? 'text-brand-wise-green' : 'text-brand-gray'
                      )}
                      strokeWidth={2.5}
                    />
                  )}
                </div>
                
                {/* Label */}
                <span
                  className={cn(
                    'text-xs sm:text-sm font-bold mt-2.5 sm:mt-3 whitespace-nowrap text-center',
                    isActive || isCompleted
                      ? 'text-brand-near-black'
                      : 'text-brand-gray'
                  )}
                >
                  {step.label}
                </span>
              </div>

              {/* Connector line */}
              {!isLast && (
                <div className="flex-1 h-1 mx-2 sm:mx-3 relative" style={{ top: '-20px' }}>
                  <div className="absolute inset-0 bg-brand-warm-light rounded-full"></div>
                  <div
                    className={cn(
                      'absolute inset-0 bg-brand-wise-green transition-all duration-500 rounded-full',
                      isCompleted ? 'w-full' : 'w-0'
                    )}
                  ></div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
