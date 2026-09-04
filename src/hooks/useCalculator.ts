'use client'

import { useState, useCallback } from 'react'
import { 
  BMRParams, 
  calculateBMR, 
  calculateResults, 
  CalculationResults,
  cmFromFeetInches,
  kgFromLbs,
  kgFromStonesLbs
} from '@/lib/utils'

export type UnitSystem = 'metric' | 'uk' | 'imperial'
export type Formula = 'mifflin' | 'harris' | 'katch'
export type ResultUnit = 'kcal' | 'kJ'

export interface FormData {
  gender: 'male' | 'female'
  age: number
  // Metric
  heightCm: number
  weightKg: number
  // UK (Stones)
  weightSt: number
  weightLbsUk: number
  // Imperial (US)
  heightFt: number
  heightIn: number
  weightLbs: number
  // Settings
  activityLevel: number
  formula: Formula
  bodyFat: number | null
  resultUnit: ResultUnit
}

const defaultFormData: FormData = {
  gender: 'male',
  age: 30,
  heightCm: 175,
  weightKg: 70,
  weightSt: 11,
  weightLbsUk: 0,
  heightFt: 5,
  heightIn: 9,
  weightLbs: 154,
  activityLevel: 1.55,
  formula: 'mifflin',
  bodyFat: null,
  resultUnit: 'kcal',
}

export function useCalculator() {
  const [currentStep, setCurrentStep] = useState(1)
  const [unitSystem, setUnitSystem] = useState<UnitSystem>('metric')
  const [formData, setFormData] = useState<FormData>(defaultFormData)
  const [results, setResults] = useState<CalculationResults | null>(null)
  const [showResults, setShowResults] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const updateFormData = useCallback((updates: Partial<FormData>) => {
    setFormData(prev => ({ ...prev, ...updates }))
    // Clear related errors
    setErrors(prev => {
      const newErrors = { ...prev }
      Object.keys(updates).forEach(key => {
        delete newErrors[key]
      })
      return newErrors
    })
  }, [])

  const getHeightCm = useCallback((): number => {
    switch (unitSystem) {
      case 'metric':
        return formData.heightCm
      case 'uk':
        return formData.heightCm
      case 'imperial':
        return cmFromFeetInches(formData.heightFt, formData.heightIn)
      default:
        return formData.heightCm
    }
  }, [unitSystem, formData])

  const getWeightKg = useCallback((): number => {
    switch (unitSystem) {
      case 'metric':
        return formData.weightKg
      case 'uk':
        return kgFromStonesLbs(formData.weightSt, formData.weightLbsUk)
      case 'imperial':
        return kgFromLbs(formData.weightLbs)
      default:
        return formData.weightKg
    }
  }, [unitSystem, formData])

  const validateStep = useCallback((step: number): boolean => {
    const newErrors: Record<string, string> = {}

    if (step === 1) {
      if (formData.age < 15 || formData.age > 80 || isNaN(formData.age)) {
        newErrors.age = 'Please enter an age between 15 and 80'
      }
    }

    if (step === 2) {
      const heightCm = getHeightCm()
      const weightKg = getWeightKg()

      if (isNaN(heightCm) || heightCm < 100 || heightCm > 250) {
        newErrors.height = 'Please enter a valid height'
      }

      if (isNaN(weightKg) || weightKg < 30 || weightKg > 300) {
        newErrors.weight = 'Please enter a valid weight'
      }
    }

    if (step === 3 && formData.formula === 'katch') {
      if (formData.bodyFat === null || formData.bodyFat < 3 || formData.bodyFat > 60) {
        newErrors.bodyFat = 'Please enter body fat % (3-60) for Katch-McArdle formula'
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }, [formData, getHeightCm, getWeightKg])

  const nextStep = useCallback(() => {
    if (!validateStep(currentStep)) return false
    
    if (currentStep < 3) {
      setCurrentStep(prev => prev + 1)
      return true
    } else {
      // Calculate results
      const params: BMRParams = {
        gender: formData.gender,
        weightKg: getWeightKg(),
        heightCm: getHeightCm(),
        age: formData.age,
        bodyFat: formData.bodyFat,
      }

      const bmr = calculateBMR(params, formData.formula)
      
      if (isNaN(bmr)) {
        setErrors({ bodyFat: 'Please enter body fat % for Katch-McArdle formula' })
        return false
      }

      const calculatedResults = calculateResults(bmr, formData.activityLevel, formData.gender)
      setResults(calculatedResults)
      setShowResults(true)
      return true
    }
  }, [currentStep, validateStep, formData, getHeightCm, getWeightKg])

  const prevStep = useCallback(() => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1)
    }
  }, [currentStep])

  const reset = useCallback(() => {
    setCurrentStep(1)
    setShowResults(false)
    setResults(null)
    setErrors({})
  }, [])

  return {
    currentStep,
    unitSystem,
    setUnitSystem,
    formData,
    updateFormData,
    results,
    showResults,
    errors,
    nextStep,
    prevStep,
    reset,
    getHeightCm,
    getWeightKg,
  }
}
