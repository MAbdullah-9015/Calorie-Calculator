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
      <label className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-cursor-ink">
        {Icon && <Icon className="w-3.5 h-3.5 text-cursor-primary" />}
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
            'w-full px-3 py-2.5 text-sm bg-cursor-surface-card border rounded-md',
            'transition-colors duration-200 placeholder:text-cursor-muted-soft',
            'focus:outline-none focus:ring-0',
            error
              ? 'border-cursor-error focus:border-cursor-error'
              : 'border-cursor-hairline focus:border-cursor-hairline-strong',
            'hover:border-cursor-hairline-strong',
            suffix && 'pr-14'
          )}
        />
        {suffix && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-cursor-muted bg-cursor-surface-strong px-1.5 py-0.5 rounded-xs">
            {suffix}
          </span>
        )}
      </div>
      {helpText && !error && (
        <p className="text-xs text-cursor-muted">{helpText}</p>
      )}
      {error && (
        <p className="text-sm text-cursor-error flex items-center gap-2 font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-cursor-error"></span>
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
      <label className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-cursor-ink">
        {Icon && <Icon className="w-3.5 h-3.5 text-cursor-primary" />}
        {label}
      </label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            'w-full px-3 py-2.5 text-sm bg-cursor-surface-card border rounded-md appearance-none cursor-pointer',
            'transition-colors duration-200',
            'focus:outline-none focus:ring-0',
            error
              ? 'border-cursor-error focus:border-cursor-error'
              : 'border-cursor-hairline focus:border-cursor-hairline-strong',
            'hover:border-cursor-hairline-strong',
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
          <svg className="w-4 h-4 text-cursor-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      {error && (
        <p className="text-sm text-cursor-error flex items-center gap-2 font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-cursor-error"></span>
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
      <label className="block text-xs sm:text-sm font-medium text-cursor-ink">{label}</label>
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
              'relative px-3 py-3 rounded-md font-medium transition-all duration-200 flex flex-row items-center justify-center gap-1.5 border',
              value === option.value
                ? 'bg-cursor-surface-card text-cursor-ink border-cursor-primary'
                : 'bg-cursor-surface-card text-cursor-body border-cursor-hairline hover:border-cursor-hairline-strong'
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
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-cursor-primary rounded-full"></span>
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
    <div className="bg-cursor-surface-strong p-1 rounded-md">
      <div className="grid grid-cols-3 gap-1">
        {options.map((option) => (
          <button
            key={option.value}
            onClick={() => onChange(option.value)}
            className={cn(
              "py-2.5 px-4 rounded-sm text-sm font-medium transition-colors duration-200",
              value === option.value
                ? "bg-cursor-surface-card text-cursor-ink"
                : "text-cursor-muted hover:text-cursor-ink"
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
          <div className="w-10 h-10 rounded-lg bg-cursor-surface-strong flex items-center justify-center">
            <Icon className="w-5 h-5 text-cursor-ink" />
          </div>
        )}
        <div>
          <h3 className="text-lg font-medium text-cursor-ink">{title}</h3>
          {description && (
            <p className="text-sm text-cursor-muted">{description}</p>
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
      <label className="block text-sm font-medium text-cursor-ink">{label}</label>
      {children}
      {error && (
        <p className="text-sm text-cursor-error flex items-center gap-2 font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-cursor-error"></span>
          {error}
        </p>
      )}
    </div>
  )
}
