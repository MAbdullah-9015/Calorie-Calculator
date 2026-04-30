'use client'

import { motion } from 'framer-motion'

interface CircularChartProps {
  percentage: number
  label: string
  value: string
  color: string
  size?: number
  strokeWidth?: number
}

export function CircularChart({
  percentage,
  label,
  value,
  color,
  size = 160,
  strokeWidth = 12
}: CircularChartProps) {
  const radius = (size - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const offset = circumference - (percentage / 100) * circumference

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        {/* Background circle */}
        <svg className="transform -rotate-90" width={size} height={size}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            fill="none"
            className="text-brand-light-surface"
          />
          {/* Progress circle */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={color}
            strokeWidth={strokeWidth}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />
        </svg>
        
        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-black text-brand-near-black">{Math.round(percentage)}%</span>
        </div>
      </div>
      
      {/* Label and value */}
      <div className="mt-4 text-center">
        <p className="text-sm font-semibold text-brand-warm-dark">{label}</p>
        <p className="text-lg font-black text-brand-near-black">{value}</p>
      </div>
    </div>
  )
}
