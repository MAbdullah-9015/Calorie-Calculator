'use client'

import { cn } from '@/lib/utils'
import { LucideIcon } from 'lucide-react'

interface FormInputProps {
  label: string
  value: number | string
  onChange: (value: number) => void
  placeholder?: string
  error?: string
  min?: number
  max?: number
  suffix?: string
  type?: 'number' | 'text'
  icon?: LucideIcon
  helpText?: string
}

export function FormInput({
  label,
  value,
  onChange,
  placeholder,
  error,
  min,
  max,
  suffix,
  type = 'number',
  icon: Icon,
  helpText
}: FormInputProps) {
  return (
    <div className="space-y-1.5">
      <label className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-brand-near-black">
        {Icon && <Icon className="w-3.5 h-3.5 text-brand-dark-green" />}
        {label}
      </label>
      <div className="relative group">
        <input
          type={type}
          value={value || ''}
          onChange={(e) => onChange(Number(e.target.value))}
          placeholder={placeholder}
          min={min}
          max={max}
          className={cn(
            'w-full px-3 py-2.5 text-sm font-semibold bg-white border-2 rounded-lg',
            'transition-all duration-200 placeholder:text-brand-gray/60 placeholder:font-normal',
            'focus:outline-none focus:ring-0',
            error 
              ? 'border-brand-danger focus:border-brand-danger bg-red-50/50' 
              : 'border-brand-warm-light focus:border-brand-dark-green focus:bg-brand-light-mint/30',
            'hover:border-brand-warm-dark/50',
            suffix && 'pr-14'
          )}
        />
        {suffix && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-brand-warm-dark bg-brand-light-surface px-1.5 py-0.5 rounded">
            {suffix}
          </span>
        )}
      </div>
      {helpText && !error && (
        <p className="text-xs text-brand-warm-dark">{helpText}</p>
      )}
      {error && (
        <p className="text-sm text-brand-danger flex items-center gap-2 font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-danger animate-pulse"></span>
          {error}
        </p>
      )}
    </div>
  )
}

interface FormSelectProps {
  label: string
  value: number | string
  onChange: (value: any) => void
  options: { value: any; label: string; description?: string }[]
  error?: string
  icon?: LucideIcon
}

export function FormSelect({
  label,
  value,
  onChange,
  options,
  error,
  icon: Icon
}: FormSelectProps) {
  return (
    <div className="space-y-1.5">
      <label className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-brand-near-black">
        {Icon && <Icon className="w-3.5 h-3.5 text-brand-dark-green" />}
        {label}
      </label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            'w-full px-3 py-2.5 text-sm font-semibold bg-white border-2 rounded-lg appearance-none cursor-pointer',
            'transition-all duration-200',
            'focus:outline-none focus:ring-0',
            error 
              ? 'border-brand-danger focus:border-brand-danger' 
              : 'border-brand-warm-light focus:border-brand-dark-green focus:bg-brand-light-mint/30',
            'hover:border-brand-warm-dark/50',
            'pr-10'
          )}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
              {option.description && ` — ${option.description}`}
            </option>
          ))}
        </select>
        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
          <svg className="w-4 h-4 text-brand-warm-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      {error && (
        <p className="text-sm text-brand-danger flex items-center gap-2 font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-danger animate-pulse"></span>
          {error}
        </p>
      )}
    </div>
  )
}

interface FormButtonGroupProps {
  label: string
  value: string
  onChange: (value: string) => void
  options: { value: string; label: string; icon?: React.ReactNode; description?: string }[]
}

export function FormButtonGroup({
  label,
  value,
  onChange,
  options
}: FormButtonGroupProps) {
  return (
    <div className="space-y-2">
      <label className="block text-xs sm:text-sm font-semibold text-brand-near-black">{label}</label>
      <div className={cn(
        'grid gap-2',
        options.length === 2 ? 'grid-cols-2' : 'grid-cols-3'
      )}>
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={cn(
              'relative px-3 py-3 rounded-lg font-semibold transition-all duration-200 flex flex-row items-center justify-center gap-1.5 border-2',
              value === option.value
                ? 'bg-brand-dark-green/10 text-brand-near-black border-brand-dark-green shadow-md'
                : 'bg-white text-brand-warm-dark border-brand-warm-light hover:border-brand-dark-green/30 hover:bg-brand-light-surface'
            )}
          >
            {option.icon && (
              <span className="text-lg">{option.icon}</span>
            )}
            <span className="text-sm">{option.label}</span>
            {option.description && (
              <span className="text-xs opacity-70">{option.description}</span>
            )}
            {value === option.value && (
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-brand-dark-green rounded-full"></span>
            )}
          </button>
        ))}
      </div>
    </div>
  )
}

interface UnitTabsProps {
  value: string
  onChange: (value: any) => void
  options: { value: string; label: string }[]
}

export function UnitTabs({ value, onChange, options }: UnitTabsProps) {
  return (
    <div className="bg-brand-light-surface p-1.5 rounded-xl">
      <div className="grid grid-cols-3 gap-1">
        {options.map((option) => (
          <button
            key={option.value}
            onClick={() => onChange(option.value)}
            className={cn(
              "py-3 px-4 rounded-lg text-sm font-semibold transition-all duration-200",
              value === option.value
                ? "bg-white text-brand-dark-green shadow-sm"
                : "text-brand-warm-dark hover:text-brand-near-black"
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}

interface FormSectionProps {
  title: string
  description?: string
  icon?: LucideIcon
  children: React.ReactNode
}

export function FormSection({ title, description, icon: Icon, children }: FormSectionProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        {Icon && (
          <div className="w-10 h-10 rounded-full bg-brand-light-mint flex items-center justify-center">
            <Icon className="w-5 h-5 text-brand-dark-green" />
          </div>
        )}
        <div>
          <h3 className="text-lg font-bold text-brand-near-black">{title}</h3>
          {description && (
            <p className="text-sm text-brand-warm-dark">{description}</p>
          )}
        </div>
      </div>
      <div className="space-y-4">
        {children}
      </div>
    </div>
  )
}

interface FormFieldProps {
  label: string
  error?: string
  children: React.ReactNode
}

export function FormField({ label, error, children }: FormFieldProps) {
  return (
    <div className="space-y-2 mb-4">
      <label className="block text-sm font-semibold text-brand-near-black">{label}</label>
      {children}
      {error && (
        <p className="text-sm text-brand-danger flex items-center gap-2 font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-danger animate-pulse"></span>
          {error}
        </p>
      )}
    </div>
  )
}
