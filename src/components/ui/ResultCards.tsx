'use client'

import { motion } from 'framer-motion'
import { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ResultCardProps {
  title: string
  value: string
  subtitle?: string
  icon: LucideIcon
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger'
  delay?: number
}

export function ResultCard({
  title,
  value,
  subtitle,
  icon: Icon,
  variant = 'secondary',
  delay = 0
}: ResultCardProps) {
  const variants = {
    primary: 'bg-brand-wise-green border-brand-wise-green',
    secondary: 'bg-brand-canvas border-brand-warm-light',
    success: 'bg-brand-light-mint border-brand-dark-green/20',
    warning: 'bg-amber-50 border-amber-200',
    danger: 'bg-red-50 border-red-200'
  }

  const iconVariants = {
    primary: 'bg-brand-dark-green/20 text-brand-dark-green',
    secondary: 'bg-brand-light-mint text-brand-dark-green',
    success: 'bg-brand-dark-green/20 text-brand-dark-green',
    warning: 'bg-amber-200 text-amber-700',
    danger: 'bg-red-200 text-red-700'
  }

  const textVariants = {
    primary: 'text-brand-dark-green',
    secondary: 'text-brand-near-black',
    success: 'text-brand-dark-green',
    warning: 'text-amber-900',
    danger: 'text-red-900'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className={cn(
        'card p-6 border-2',
        variants[variant]
      )}
    >
      <div className="flex items-start gap-4">
        <div className={cn(
          'w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0',
          iconVariants[variant]
        )}>
          <Icon className="w-6 h-6" />
        </div>
        
        <div className="flex-1 min-w-0">
          <p className={cn(
            'text-sm font-semibold mb-1',
            textVariants[variant]
          )}>
            {title}
          </p>
          <p className={cn(
            'text-3xl font-black mb-1',
            textVariants[variant]
          )}>
            {value}
          </p>
          {subtitle && (
            <p className={cn(
              'text-sm',
              variant === 'primary' ? 'text-brand-dark-green/70' : 'text-brand-warm-dark'
            )}>
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  )
}

interface GoalCardProps {
  title: string
  subtitle: string
  value: string
  icon: LucideIcon
  iconColor: string
  bgColor: string
  highlighted?: boolean
  delay?: number
}

export function GoalCard({
  title,
  subtitle,
  value,
  icon: Icon,
  iconColor,
  bgColor,
  highlighted = false,
  delay = 0
}: GoalCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay }}
      className={cn(
        'card p-5 transition-all duration-200',
        highlighted
          ? 'border-2 border-brand-wise-green bg-brand-light-mint'
          : 'border border-brand-warm-light hover:border-brand-wise-green/50'
      )}
    >
      <div className="flex items-center gap-4">
        <div className={cn('w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0', bgColor)}>
          <Icon className={cn('w-5 h-5', iconColor)} />
        </div>
        
        <div className="flex-1 min-w-0">
          <p className={cn(
            'font-bold text-brand-near-black',
            highlighted && 'text-brand-dark-green'
          )}>
            {title}
          </p>
          <p className="text-sm text-brand-warm-dark">{subtitle}</p>
        </div>
        
        <div className="text-right">
          <p className={cn(
            'text-2xl font-black',
            highlighted ? 'text-brand-dark-green' : 'text-brand-near-black'
          )}>
            {value}
          </p>
          {highlighted && (
            <p className="text-xs font-semibold text-brand-dark-green">Recommended</p>
          )}
        </div>
      </div>
    </motion.div>
  )
}
