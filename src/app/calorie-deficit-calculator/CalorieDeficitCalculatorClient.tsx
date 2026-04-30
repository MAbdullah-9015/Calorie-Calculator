'use client'

import { useState } from 'react'
import { Calculator, TrendingDown } from 'lucide-react'
import { calculateBMR, BMRParams, formatNumber, CALORIES_PER_KG } from '@/lib/utils'

type UnitSystem = 'metric' | 'uk' | 'imperial'
type WeightLossGoal = 'moderate' | 'fast'

export function CalorieDeficitCalculatorClient() {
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
  
  // Weight loss goal
  const [goal, setGoal] = useState<WeightLossGoal>('moderate')
  
  // Target weight
  const [targetWeightKg, setTargetWeightKg] = useState<number>(65)
  const [targetWeightSt, setTargetWeightSt] = useState<number>(10)
  const [targetWeightLbsUk, setTargetWeightLbsUk] = useState<number>(3)
  const [targetWeightLbs, setTargetWeightLbs] = useState<number>(143)
  
  const [results, setResults] = useState<{
    tdee: number
    dailyIntake: number
    deficit: number
    weeklyLoss: number
    weeksToGoal: number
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

  const getTargetWeightKg = (): number => {
    if (unitSystem === 'uk') {
      return targetWeightSt * 6.35029318 + targetWeightLbsUk * 0.45359237
    }
    if (unitSystem === 'imperial') {
      return targetWeightLbs * 0.45359237
    }
    return targetWeightKg
  }

  const handleCalculate = () => {
    setError('')
    
    const height = getHeightCm()
    const weight = getWeightKg()
    const targetWeight = getTargetWeightKg()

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
    if (targetWeight < 30 || targetWeight > 300 || isNaN(targetWeight)) {
      setError('Please enter a valid target weight')
      return
    }
    if (targetWeight >= weight) {
      setError('Target weight must be less than current weight')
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
    
    // Calculate deficit based on goal
    // Moderate: 0.5kg/week = 500-600 cal deficit (NHS recommended)
    // Fast: 1kg/week = 1000 cal deficit
    const targetDeficit = goal === 'moderate' ? 600 : 1000
    
    // Ensure we don't go below minimum thresholds
    const minCalories = gender === 'female' ? 1200 : 1500
    let dailyIntake = tdee - targetDeficit
    
    if (dailyIntake < minCalories) {
      dailyIntake = minCalories
    }
    
    const actualDeficit = tdee - dailyIntake
    
    // Calculate weekly loss (kg)
    const weeklyLoss = (actualDeficit * 7) / CALORIES_PER_KG
    
    // Calculate weeks to goal
    const weightToLose = weight - targetWeight
    const weeksToGoal = Math.ceil(weightToLose / weeklyLoss)

    setResults({
      tdee,
      dailyIntake,
      deficit: actualDeficit,
      weeklyLoss: Math.round(weeklyLoss * 10) / 10,
      weeksToGoal,
    })
  }

  return (
    <div className="space-y-6">
      {/* Unit System Selector */}
      <div>
        <label className="label">Unit System</label>
        <div className="grid grid-cols-3 gap-3">
          {(['metric', 'uk', 'imperial'] as const).map((system) => (
            <button
              key={system}
              onClick={() => setUnitSystem(system)}
              className={`px-4 py-3 rounded-lg font-semibold transition-all ${
                unitSystem === system
                  ? 'bg-brand-wise-green text-brand-dark-green scale-100'
                  : 'bg-brand-light-surface text-brand-warm-dark hover:scale-105 active:scale-95'
              }`}
            >
              {system === 'metric' ? 'Metric' : system === 'uk' ? 'UK (St/Lbs)' : 'US (Lbs/In)'}
            </button>
          ))}
        </div>
      </div>

      {/* Gender */}
      <div>
        <label className="label">Gender</label>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => setGender('male')}
            className={`px-4 py-3 rounded-lg font-semibold transition-all ${
              gender === 'male'
                ? 'bg-brand-wise-green text-brand-dark-green scale-100'
                : 'bg-brand-light-surface text-brand-warm-dark hover:scale-105 active:scale-95'
            }`}
          >
            Male
          </button>
          <button
            onClick={() => setGender('female')}
            className={`px-4 py-3 rounded-lg font-semibold transition-all ${
              gender === 'female'
                ? 'bg-brand-wise-green text-brand-dark-green scale-100'
                : 'bg-brand-light-surface text-brand-warm-dark hover:scale-105 active:scale-95'
            }`}
          >
            Female
          </button>
        </div>
      </div>

      {/* Age */}
      <div>
        <label htmlFor="age" className="label">Age (years)</label>
        <input
          type="number"
          id="age"
          value={age}
          onChange={(e) => setAge(Number(e.target.value))}
          className="input"
          min="15"
          max="80"
        />
      </div>

      {/* Height - Metric */}
      {unitSystem === 'metric' && (
        <div>
          <label htmlFor="heightCm" className="label">Height (cm)</label>
          <input
            type="number"
            id="heightCm"
            value={heightCm}
            onChange={(e) => setHeightCm(Number(e.target.value))}
            className="input"
            min="100"
            max="250"
          />
        </div>
      )}

      {/* Height - Imperial */}
      {unitSystem === 'imperial' && (
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="heightFt" className="label">Height (feet)</label>
            <input
              type="number"
              id="heightFt"
              value={heightFt}
              onChange={(e) => setHeightFt(Number(e.target.value))}
              className="input"
              min="3"
              max="8"
            />
          </div>
          <div>
            <label htmlFor="heightIn" className="label">Height (inches)</label>
            <input
              type="number"
              id="heightIn"
              value={heightIn}
              onChange={(e) => setHeightIn(Number(e.target.value))}
              className="input"
              min="0"
              max="11"
            />
          </div>
        </div>
      )}

      {/* Height - UK (uses cm) */}
      {unitSystem === 'uk' && (
        <div>
          <label htmlFor="heightCmUk" className="label">Height (cm)</label>
          <input
            type="number"
            id="heightCmUk"
            value={heightCm}
            onChange={(e) => setHeightCm(Number(e.target.value))}
            className="input"
            min="100"
            max="250"
          />
        </div>
      )}

      {/* Current Weight - Metric */}
      {unitSystem === 'metric' && (
        <div>
          <label htmlFor="weightKg" className="label">Current Weight (kg)</label>
          <input
            type="number"
            id="weightKg"
            value={weightKg}
            onChange={(e) => setWeightKg(Number(e.target.value))}
            className="input"
            min="30"
            max="300"
          />
        </div>
      )}

      {/* Current Weight - UK (Stones) */}
      {unitSystem === 'uk' && (
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="weightSt" className="label">Current Weight (stones)</label>
            <input
              type="number"
              id="weightSt"
              value={weightSt}
              onChange={(e) => setWeightSt(Number(e.target.value))}
              className="input"
              min="5"
              max="50"
            />
          </div>
          <div>
            <label htmlFor="weightLbsUk" className="label">Current Weight (pounds)</label>
            <input
              type="number"
              id="weightLbsUk"
              value={weightLbsUk}
              onChange={(e) => setWeightLbsUk(Number(e.target.value))}
              className="input"
              min="0"
              max="13"
            />
          </div>
        </div>
      )}

      {/* Current Weight - Imperial */}
      {unitSystem === 'imperial' && (
        <div>
          <label htmlFor="weightLbs" className="label">Current Weight (lbs)</label>
          <input
            type="number"
            id="weightLbs"
            value={weightLbs}
            onChange={(e) => setWeightLbs(Number(e.target.value))}
            className="input"
            min="66"
            max="660"
          />
        </div>
      )}

      {/* Target Weight - Metric */}
      {unitSystem === 'metric' && (
        <div>
          <label htmlFor="targetWeightKg" className="label">Target Weight (kg)</label>
          <input
            type="number"
            id="targetWeightKg"
            value={targetWeightKg}
            onChange={(e) => setTargetWeightKg(Number(e.target.value))}
            className="input"
            min="30"
            max="300"
          />
        </div>
      )}

      {/* Target Weight - UK (Stones) */}
      {unitSystem === 'uk' && (
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="targetWeightSt" className="label">Target Weight (stones)</label>
            <input
              type="number"
              id="targetWeightSt"
              value={targetWeightSt}
              onChange={(e) => setTargetWeightSt(Number(e.target.value))}
              className="input"
              min="5"
              max="50"
            />
          </div>
          <div>
            <label htmlFor="targetWeightLbsUk" className="label">Target Weight (pounds)</label>
            <input
              type="number"
              id="targetWeightLbsUk"
              value={targetWeightLbsUk}
              onChange={(e) => setTargetWeightLbsUk(Number(e.target.value))}
              className="input"
              min="0"
              max="13"
            />
          </div>
        </div>
      )}

      {/* Target Weight - Imperial */}
      {unitSystem === 'imperial' && (
        <div>
          <label htmlFor="targetWeightLbs" className="label">Target Weight (lbs)</label>
          <input
            type="number"
            id="targetWeightLbs"
            value={targetWeightLbs}
            onChange={(e) => setTargetWeightLbs(Number(e.target.value))}
            className="input"
            min="66"
            max="660"
          />
        </div>
      )}

      {/* Activity Level */}
      <div>
        <label htmlFor="activityLevel" className="label">Activity Level</label>
        <select
          id="activityLevel"
          value={activityLevel}
          onChange={(e) => setActivityLevel(Number(e.target.value))}
          className="select"
        >
          <option value={1.2}>Sedentary (little or no exercise)</option>
          <option value={1.375}>Lightly Active (light exercise 1-3 days/week)</option>
          <option value={1.55}>Moderately Active (moderate exercise 3-5 days/week)</option>
          <option value={1.725}>Very Active (hard exercise 6-7 days/week)</option>
          <option value={1.9}>Extra Active (very hard exercise, physical job)</option>
        </select>
      </div>

      {/* Weight Loss Goal */}
      <div>
        <label className="label">Weight Loss Goal</label>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => setGoal('moderate')}
            className={`px-4 py-3 rounded-lg font-semibold transition-all ${
              goal === 'moderate'
                ? 'bg-brand-wise-green text-brand-dark-green scale-100'
                : 'bg-brand-light-surface text-brand-warm-dark hover:scale-105 active:scale-95'
            }`}
          >
            <div className="text-sm">0.5kg/week</div>
            <div className="text-xs opacity-75">NHS Recommended</div>
          </button>
          <button
            onClick={() => setGoal('fast')}
            className={`px-4 py-3 rounded-lg font-semibold transition-all ${
              goal === 'fast'
                ? 'bg-brand-wise-green text-brand-dark-green scale-100'
                : 'bg-brand-light-surface text-brand-warm-dark hover:scale-105 active:scale-95'
            }`}
          >
            <div className="text-sm">1kg/week</div>
            <div className="text-xs opacity-75">Faster Loss</div>
          </button>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-800 text-sm">
          {error}
        </div>
      )}

      {/* Calculate Button */}
      <button
        onClick={handleCalculate}
        className="w-full btn-primary"
      >
        <Calculator className="w-5 h-5" />
        Calculate Deficit
      </button>

      {/* Results */}
      {results !== null && (
        <div className="mt-8 space-y-4">
          <div className="p-6 bg-brand-wise-green rounded-card">
            <div className="text-center">
              <p className="text-sm font-semibold text-brand-dark-green mb-2 uppercase tracking-wide">
                Your Maintenance Calories (TDEE)
              </p>
              <p className="font-display text-5xl md:text-6xl font-black leading-[0.85] text-brand-dark-green">
                {formatNumber(results.tdee)}
              </p>
              <p className="text-lg font-semibold text-brand-dark-green mt-1">kcal/day</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="card p-6">
              <div className="flex items-center gap-2 mb-2">
                <TrendingDown className="w-5 h-5 text-brand-wise-green" />
                <p className="text-sm font-semibold text-brand-warm-dark uppercase tracking-wide">
                  Daily Calorie Target
                </p>
              </div>
              <p className="text-3xl font-black text-brand-near-black">
                {formatNumber(results.dailyIntake)}
              </p>
              <p className="text-sm text-brand-warm-dark mt-1">kcal/day</p>
            </div>

            <div className="card p-6">
              <p className="text-sm font-semibold text-brand-warm-dark uppercase tracking-wide mb-2">
                Daily Deficit
              </p>
              <p className="text-3xl font-black text-brand-near-black">
                {formatNumber(results.deficit)}
              </p>
              <p className="text-sm text-brand-warm-dark mt-1">kcal/day</p>
            </div>

            <div className="card p-6">
              <p className="text-sm font-semibold text-brand-warm-dark uppercase tracking-wide mb-2">
                Estimated Weekly Loss
              </p>
              <p className="text-3xl font-black text-brand-near-black">
                {results.weeklyLoss}kg
              </p>
              <p className="text-sm text-brand-warm-dark mt-1">per week</p>
            </div>

            <div className="card p-6">
              <p className="text-sm font-semibold text-brand-warm-dark uppercase tracking-wide mb-2">
                Time to Goal
              </p>
              <p className="text-3xl font-black text-brand-near-black">
                {results.weeksToGoal}
              </p>
              <p className="text-sm text-brand-warm-dark mt-1">weeks</p>
            </div>
          </div>

          <div className="p-4 bg-brand-light-mint rounded-lg border border-brand-dark-green/20">
            <p className="text-sm text-brand-dark-green leading-relaxed">
              <strong>Remember:</strong> Eat {formatNumber(results.dailyIntake)} calories per day to lose approximately {results.weeklyLoss}kg per week. Track your progress weekly and adjust if needed. For best results, combine with regular exercise and prioritize whole foods.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
