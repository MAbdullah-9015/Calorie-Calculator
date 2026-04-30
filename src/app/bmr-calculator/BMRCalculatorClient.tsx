'use client'

import { useState } from 'react'
import { Calculator, User, Ruler, Scale, Heart } from 'lucide-react'
import { calculateBMR, BMRParams, formatNumber } from '@/lib/utils'
import { FormInput, FormButtonGroup } from '@/components/ui/FormComponents'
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

export function BMRCalculatorClient() {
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
  
  const [bmr, setBmr] = useState<number | null>(null)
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

    const result = calculateBMR(params, 'mifflin')
    setBmr(Math.round(result))
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="card p-6 sm:p-8 lg:p-12">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-black text-brand-near-black mb-3">Calculate Your BMR</h2>
          <p className="text-base sm:text-lg text-brand-warm-dark">Find out how many calories your body burns at rest</p>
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
            Calculate BMR
          </button>
        </div>

        {bmr !== null && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-10 pt-10 border-t-2 border-brand-warm-light"
          >
            <div className="bg-brand-wise-green rounded-2xl p-6 sm:p-8 text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-brand-dark-green/20 rounded-full mb-3 sm:mb-4">
                <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-brand-dark-green" />
              </div>
              <p className="text-brand-dark-green text-xs sm:text-sm font-medium mb-2">Your Basal Metabolic Rate</p>
              <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-dark-green mb-2">
                {formatNumber(bmr)}
                <span className="text-base sm:text-xl font-normal text-brand-dark-green/80 ml-2">kcal</span>
              </div>
              <p className="text-brand-dark-green/80 text-xs sm:text-sm mb-6">calories burned per day at rest</p>
              <div className="pt-6 border-t border-brand-dark-green/20">
                <p className="text-sm sm:text-base text-brand-dark-green leading-relaxed">
                  This is the number of calories your body burns at complete rest. To calculate your Total Daily Energy Expenditure (TDEE) and get personalised calorie targets for weight loss or gain, use our <a href="/" className="font-bold underline hover:no-underline">full calculator</a>.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
