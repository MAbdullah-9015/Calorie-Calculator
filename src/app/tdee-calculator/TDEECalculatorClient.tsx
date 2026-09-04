'use client'

import { useState } from 'react'
import { Calculator, TrendingUp, TrendingDown, Minus, User, Zap, Target } from 'lucide-react'
import { calculateBMR, BMRParams, formatNumber, ACTIVITY_LEVELS, MIN_CALORIES_MALE, MIN_CALORIES_FEMALE } from '@/lib/utils'
import { FormInput, FormButtonGroup, FormSelect } from '@/components/ui/FormComponents'
import { motion } from 'framer-motion'

type UnitSystem = 'metric' | 'uk' | 'imperial'

function UnitTabs({ value, onChange }: { value: UnitSystem; onChange: (v: UnitSystem) => void }) {
  const tabs: { value: UnitSystem; label: string }[] = [
    { value: 'metric', label: 'Metric' },
    { value: 'uk', label: 'UK (St/Lbs)' },
    { value: 'imperial', label: 'US (Lbs/In)' },
  ]

  return (
    <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-6">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          onClick={() => onChange(tab.value)}
          className={`py-2.5 sm:py-3 px-2 sm:px-4 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-200 ${
            value === tab.value
              ? 'bg-brand-wise-green text-brand-dark-green scale-100'
              : 'bg-brand-light-surface text-brand-warm-dark hover:scale-105 active:scale-95'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}

export function TDEECalculatorClient() {
  const [unitSystem, setUnitSystem] = useState<UnitSystem>('metric')
  const [gender, setGender] = useState<'male' | 'female'>('male')
  const [age, setAge] = useState<number>(30)
  
  // Metric
  const [heightCm, setHeightCm] = useState<number>(175)
  const [weightKg, setWeightKg] = useState<number>(70)
  
  // UK (Stones)
  const [weightSt, setWeightSt] = useState<number>(11)
  const [weightLbsUk, setWeightLbsUk] = useState<number>(0)
  
  // Imperial (US)
  const [heightFt, setHeightFt] = useState<number>(5)
  const [heightIn, setHeightIn] = useState<number>(9)
  const [weightLbs, setWeightLbs] = useState<number>(154)
  
  // Activity level
  const [activityLevel, setActivityLevel] = useState<number>(1.55)
  
  const [results, setResults] = useState<{
    bmr: number
    tdee: number
    maintenance: number
    mildLoss: number
    moderateLoss: number
    extremeLoss: number
    mildGain: number
    moderateGain: number
  } | null>(null)
  const [error, setError] = useState<string>('')

  const getHeightCm = (): number => {
    if (unitSystem === 'imperial') {
      return heightFt * 30.48 + heightIn * 2.54
    }
    return heightCm
  }

  const getWeightKg = (): number => {
    if (unitSystem === 'uk') {
      return weightSt * 6.35029318 + weightLbsUk * 0.45359237
    }
    if (unitSystem === 'imperial') {
      return weightLbs * 0.45359237
    }
    return weightKg
  }

  const handleCalculate = () => {
    setError('')
    
    const height = getHeightCm()
    const weight = getWeightKg()

    // Validation
    if (age < 15 || age > 80 || isNaN(age)) {
      setError('Please enter an age between 15 and 80')
      return
    }
    if (height < 100 || height > 250 || isNaN(height)) {
      setError('Please enter a valid height')
      return
    }
    if (weight < 30 || weight > 300 || isNaN(weight)) {
      setError('Please enter a valid weight')
      return
    }

    const params: BMRParams = {
      gender,
      weightKg: weight,
      heightCm: height,
      age,
    }

    const bmr = calculateBMR(params, 'mifflin')
    const tdee = Math.round(bmr * activityLevel)
    const minCalories = gender === 'male' ? MIN_CALORIES_MALE : MIN_CALORIES_FEMALE

    setResults({
      bmr: Math.round(bmr),
      tdee,
      maintenance: tdee,
      mildLoss: Math.max(minCalories, Math.round(tdee - 250)),
      moderateLoss: Math.max(minCalories, Math.round(tdee - 600)),
      extremeLoss: Math.max(minCalories, Math.round(tdee - 1000)),
      mildGain: Math.round(tdee + 250),
      moderateGain: Math.round(tdee + 500),
    })
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="card p-6 sm:p-8 lg:p-12">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-black text-brand-near-black mb-3">Calculate Your TDEE</h2>
          <p className="text-base sm:text-lg text-brand-warm-dark">Find your Total Daily Energy Expenditure</p>
        </div>

        <div className="max-w-md mx-auto space-y-8">
          <FormButtonGroup
            label="Gender"
            value={gender}
            onChange={(value) => setGender(value as 'male' | 'female')}
            options={[
              { value: 'male', label: 'Male', icon: <User className="w-5 h-5" /> },
              { value: 'female', label: 'Female', icon: <User className="w-5 h-5" /> },
            ]}
          />

          <FormInput
            label="Age"
            value={age}
            onChange={(value) => setAge(value)}
            placeholder="30"
            min={15}
            max={80}
            suffix="years"
          />

          <UnitTabs value={unitSystem} onChange={setUnitSystem} />

          {unitSystem === 'metric' && (
            <>
              <FormInput
                label="Height"
                value={heightCm}
                onChange={(value) => setHeightCm(value)}
                placeholder="170"
                min={100}
                max={250}
                suffix="cm"
              />
              <FormInput
                label="Weight"
                value={weightKg}
                onChange={(value) => setWeightKg(value)}
                placeholder="70"
                min={30}
                max={300}
                suffix="kg"
              />
            </>
          )}

          {unitSystem === 'uk' && (
            <>
              <FormInput
                label="Height"
                value={heightCm}
                onChange={(value) => setHeightCm(value)}
                placeholder="170"
                min={100}
                max={250}
                suffix="cm"
              />
              <div className="grid grid-cols-2 gap-4">
                <FormInput
                  label="Stones"
                  value={weightSt}
                  onChange={(value) => setWeightSt(value)}
                  placeholder="11"
                  min={5}
                  max={50}
                  suffix="st"
                />
                <FormInput
                  label="Pounds"
                  value={weightLbsUk}
                  onChange={(value) => setWeightLbsUk(value)}
                  placeholder="0"
                  min={0}
                  max={13}
                  suffix="lbs"
                />
              </div>
            </>
          )}

          {unitSystem === 'imperial' && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <FormInput
                  label="Feet"
                  value={heightFt}
                  onChange={(value) => setHeightFt(value)}
                  placeholder="5"
                  min={3}
                  max={8}
                  suffix="ft"
                />
                <FormInput
                  label="Inches"
                  value={heightIn}
                  onChange={(value) => setHeightIn(value)}
                  placeholder="9"
                  min={0}
                  max={11}
                  suffix="in"
                />
              </div>
              <FormInput
                label="Weight"
                value={weightLbs}
                onChange={(value) => setWeightLbs(value)}
                placeholder="154"
                min={66}
                max={660}
                suffix="lbs"
              />
            </>
          )}

          <FormSelect
            label="Activity Level"
            value={activityLevel}
            onChange={(value) => setActivityLevel(parseFloat(value))}
            options={ACTIVITY_LEVELS.map(level => ({
              value: level.value,
              label: level.label,
              description: level.description
            }))}
          />

          {error && (
            <div className="p-4 bg-red-50 border-2 border-brand-danger rounded-xl text-brand-danger text-sm font-semibold">
              {error}
            </div>
          )}

          <button
            onClick={handleCalculate}
            className="w-full py-4 px-8 rounded-xl bg-brand-wise-green text-brand-dark-green text-base font-bold hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-brand-wise-green/20"
          >
            <Calculator className="w-5 h-5" />
            Calculate TDEE
          </button>
        </div>

        {results !== null && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-10 pt-10 border-t-2 border-brand-warm-light"
          >
            {/* Main TDEE Result */}
            <div className="bg-brand-wise-green rounded-2xl p-6 sm:p-8 text-center mb-8">
              <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-brand-dark-green/20 rounded-full mb-3 sm:mb-4">
                <Zap className="w-6 h-6 sm:w-8 sm:h-8 text-brand-dark-green" />
              </div>
              <p className="text-brand-dark-green text-xs sm:text-sm font-medium mb-2">Your Total Daily Energy Expenditure</p>
              <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-dark-green mb-2">
                {formatNumber(results.tdee)}
                <span className="text-base sm:text-xl font-normal text-brand-dark-green/80 ml-2">kcal</span>
              </div>
              <p className="text-brand-dark-green/80 text-xs sm:text-sm mb-6">calories burned per day</p>
              <div className="pt-6 border-t border-brand-dark-green/20">
                <p className="text-sm sm:text-base text-brand-dark-green leading-relaxed">
                  This is your maintenance level—the number of calories you burn each day including all activities. Your BMR (calories at rest) is <strong>{formatNumber(results.bmr)} kcal/day</strong>.
                </p>
              </div>
            </div>

            {/* Calorie Targets */}
            <h3 className="text-2xl sm:text-3xl font-black text-brand-near-black mb-6 text-center flex items-center justify-center gap-2">
              <Target className="w-6 h-6 text-brand-wise-green" />
              Your Calorie Goals
            </h3>
            
            <div className="space-y-3 max-w-2xl mx-auto mb-8">
              {/* Mild Loss */}
              <div className="bg-white rounded-xl p-5 border-2 border-brand-warm-light">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <TrendingDown className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-bold text-brand-near-black">Mild Weight Loss</p>
                      <p className="text-sm text-brand-warm-dark">250 kcal deficit</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-brand-near-black">{formatNumber(results.mildLoss)}</p>
                    <p className="text-xs text-brand-warm-dark">kcal/day</p>
                  </div>
                </div>
              </div>

              {/* NHS Recommended */}
              <div className="bg-brand-light-mint rounded-xl p-5 border-2 border-brand-wise-green">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-brand-wise-green rounded-full flex items-center justify-center flex-shrink-0">
                      <Target className="w-5 h-5 text-brand-dark-green" />
                    </div>
                    <div>
                      <p className="font-bold text-brand-dark-green">NHS Recommended</p>
                      <p className="text-sm text-brand-dark-green/80">600 kcal deficit</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-brand-dark-green">{formatNumber(results.moderateLoss)}</p>
                    <p className="text-xs text-brand-dark-green/80">kcal/day</p>
                  </div>
                </div>
              </div>

              {/* Extreme Loss */}
              <div className="bg-white rounded-xl p-5 border-2 border-brand-warm-light">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <TrendingDown className="w-5 h-5 text-red-600" />
                    </div>
                    <div>
                      <p className="font-bold text-brand-near-black">Extreme Weight Loss</p>
                      <p className="text-sm text-brand-warm-dark">1000 kcal deficit</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-brand-near-black">{formatNumber(results.extremeLoss)}</p>
                    <p className="text-xs text-brand-warm-dark">kcal/day</p>
                  </div>
                </div>
              </div>

              {/* Maintenance */}
              <div className="bg-white rounded-xl p-5 border-2 border-brand-warm-light">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Minus className="w-5 h-5 text-gray-600" />
                    </div>
                    <div>
                      <p className="font-bold text-brand-near-black">Maintenance</p>
                      <p className="text-sm text-brand-warm-dark">Maintain current weight</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-brand-near-black">{formatNumber(results.maintenance)}</p>
                    <p className="text-xs text-brand-warm-dark">kcal/day</p>
                  </div>
                </div>
              </div>

              {/* Mild Gain */}
              <div className="bg-white rounded-xl p-5 border-2 border-brand-warm-light">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <p className="font-bold text-brand-near-black">Mild Muscle Gain</p>
                      <p className="text-sm text-brand-warm-dark">250 kcal surplus</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-brand-near-black">{formatNumber(results.mildGain)}</p>
                    <p className="text-xs text-brand-warm-dark">kcal/day</p>
                  </div>
                </div>
              </div>

              {/* Moderate Gain */}
              <div className="bg-white rounded-xl p-5 border-2 border-brand-warm-light">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <p className="font-bold text-brand-near-black">Moderate Muscle Gain</p>
                      <p className="text-sm text-brand-warm-dark">500 kcal surplus</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-brand-near-black">{formatNumber(results.moderateGain)}</p>
                    <p className="text-xs text-brand-warm-dark">kcal/day</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Summary Note */}
            <div className="p-5 bg-brand-light-mint rounded-xl border-2 border-brand-dark-green/20 max-w-2xl mx-auto">
              <p className="text-sm text-brand-dark-green leading-relaxed">
                <strong>How to use these numbers:</strong> Choose the calorie target that matches your goal. Track your weight weekly and adjust if needed. For weight loss, the NHS recommends the moderate option (600 kcal deficit) for sustainable results.
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
