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
    <div className="w-full mb-6 sm:mb-8">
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
                    'w-12 h-12 sm:w-14 sm:h-14 rounded-lg flex items-center justify-center transition-all duration-300 border relative z-10',
                    isCompleted
                      ? 'bg-cursor-primary border-cursor-primary'
                      : isActive
                      ? 'bg-cursor-surface-card border-cursor-primary'
                      : 'bg-cursor-surface-card border-cursor-hairline'
                  )}
                >
                  {isCompleted ? (
                    <Check className="w-6 h-6 sm:w-7 sm:h-7 text-cursor-on-primary" />
                  ) : (
                    <Icon
                      className={cn(
                        'w-5 h-5 sm:w-6 sm:h-6',
                        isActive ? 'text-cursor-primary' : 'text-cursor-muted'
                      )}
                    />
                  )}
                </div>

                {/* Label */}
                <span
                  className={cn(
                    'text-xs sm:text-sm font-medium mt-2 sm:mt-2.5 whitespace-nowrap text-center',
                    isActive || isCompleted
                      ? 'text-cursor-ink'
                      : 'text-cursor-muted'
                  )}
                >
                  {step.label}
                </span>
              </div>

              {/* Connector line */}
              {!isLast && (
                <div className="flex-1 h-0.5 mx-2 sm:mx-3 relative" style={{ top: '-20px' }}>
                  <div className="absolute inset-0 bg-cursor-hairline rounded-full"></div>
                  <div
                    className={cn(
                      'absolute inset-0 bg-cursor-primary transition-all duration-500 rounded-full',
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
