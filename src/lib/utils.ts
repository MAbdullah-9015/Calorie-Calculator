import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// NHS recommended deficit
export const NHS_DEFICIT = 600

// Minimum safe daily calorie intake by gender (do not recommend below these)
export const MIN_CALORIES_FEMALE = 1200
export const MIN_CALORIES_MALE = 1500

// Calories per kg of body weight
export const CALORIES_PER_KG = 7700

// Days of the week
export const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

// Unit conversions
export const cmFromFeetInches = (ft: number, inches: number): number => {
  return (ft || 0) * 30.48 + (inches || 0) * 2.54
}

export const kgFromLbs = (lbs: number): number => {
  return (lbs || 0) * 0.45359237
}

export const kgFromStonesLbs = (st: number, lbs: number): number => {
  return (st || 0) * 6.35029318 + (lbs || 0) * 0.45359237
}

// Convert kcal to kJ
export const kcalToKj = (kcal: number): number => {
  return Math.round(kcal * 4.1868)
}

// Format number with commas
export const formatNumber = (num: number): string => {
  return num.toLocaleString('en-GB')
}

// BMR Formulas
export interface BMRParams {
  gender: 'male' | 'female'
  weightKg: number
  heightCm: number
  age: number
  bodyFat?: number | null
}

export const bmrMifflin = ({ gender, weightKg, heightCm, age }: BMRParams): number => {
  return 10 * weightKg + 6.25 * heightCm - 5 * age + (gender === 'male' ? 5 : -161)
}

export const bmrHarris = ({ gender, weightKg, heightCm, age }: BMRParams): number => {
  if (gender === 'male') {
    return 88.362 + 13.397 * weightKg + 4.799 * heightCm - 5.677 * age
  }
  return 447.593 + 9.247 * weightKg + 3.098 * heightCm - 4.330 * age
}

export const bmrKatch = ({ weightKg, bodyFat }: BMRParams): number => {
  if (bodyFat === null || bodyFat === undefined) return NaN
  const leanMass = weightKg * (1 - bodyFat / 100)
  return 370 + 21.6 * leanMass
}

// Calculate all BMR formulas
export const calculateBMR = (params: BMRParams, formula: 'mifflin' | 'harris' | 'katch'): number => {
  switch (formula) {
    case 'mifflin':
      return bmrMifflin(params)
    case 'harris':
      return bmrHarris(params)
    case 'katch':
      return bmrKatch(params)
    default:
      return bmrMifflin(params)
  }
}

// Activity level multipliers
export const ACTIVITY_LEVELS = [
  { value: 1, label: 'Basal Metabolic Rate (BMR only)', description: 'No activity factor applied' },
  { value: 1.2, label: 'Sedentary', description: 'Little or no exercise, desk job' },
  { value: 1.375, label: 'Lightly Active', description: 'Light exercise 1-3 days/week' },
  { value: 1.55, label: 'Moderately Active', description: 'Moderate exercise 3-5 days/week' },
  { value: 1.725, label: 'Very Active', description: 'Hard exercise 6-7 days/week' },
  { value: 1.9, label: 'Extra Active', description: 'Very hard exercise, physical job' },
]

// Zigzag calorie cycling
export const buildZigzag = (targetKcal: number, highKcal: number, highDays: Set<number>): number[] => {
  const step = 25
  const totalDays = 7
  const lowDaysCount = totalDays - highDays.size

  let lowValue = (totalDays * targetKcal - highDays.size * highKcal) / lowDaysCount
  lowValue = Math.round(lowValue / step) * step

  const schedule = Array(7).fill(lowValue)
  highDays.forEach(i => {
    schedule[i] = highKcal
  })

  // Balance
  const targetSum = totalDays * targetKcal
  let currentSum = schedule.reduce((a, b) => a + b, 0)
  let delta = Math.round(targetSum - currentSum)

  const lowIndices = Array.from({ length: 7 }, (_, i) => i).filter(i => !highDays.has(i))
  let j = 0
  while (Math.abs(delta) >= step && j < 50) {
    const idx = lowIndices[j % lowIndices.length]
    schedule[idx] += Math.sign(delta) * step
    currentSum = schedule.reduce((a, b) => a + b, 0)
    delta = Math.round(targetSum - currentSum)
    j++
  }

  return schedule
}

// Calculate complete results
export interface CalculationResults {
  bmr: number
  tdee: number
  mildLoss: number
  nhsLoss: number
  extremeLoss: number
  mildGain: number
  moderateGain: number
}

export const calculateResults = (bmr: number, activityLevel: number, gender: 'male' | 'female' = 'female'): CalculationResults => {
  const tdee = Math.round(bmr * activityLevel)
  const minCalories = gender === 'male' ? MIN_CALORIES_MALE : MIN_CALORIES_FEMALE

  return {
    bmr: Math.round(bmr),
    tdee,
    mildLoss: Math.max(minCalories, Math.round(tdee - 250)),
    nhsLoss: Math.max(minCalories, Math.round(tdee - NHS_DEFICIT)),
    extremeLoss: Math.max(minCalories, Math.round(tdee - 1000)),
    mildGain: Math.round(tdee + 250),
    moderateGain: Math.round(tdee + 500),
  }
}
