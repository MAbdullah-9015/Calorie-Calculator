'use client'

import { ChevronRight, ChevronLeft, RotateCcw, User, Ruler, Activity, Zap, TrendingDown, TrendingUp, Scale, Heart, Target, UserCircle } from 'lucide-react'
import { useCalculator, UnitSystem } from '@/hooks/useCalculator'
import { cn, ACTIVITY_LEVELS, formatNumber, kcalToKj, buildZigzag, DAYS } from '@/lib/utils'
import { useState } from 'react'
import { WhatToDoNext } from './WhatToDoNext'
import { Stepper } from '../ui/Stepper'
import { FormInput, FormSelect, FormButtonGroup, FormField } from '../ui/FormComponents'
import { motion } from 'framer-motion'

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
          className={cn(
            "py-2.5 sm:py-3 px-2 sm:px-4 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-200",
            value === tab.value
              ? "bg-brand-wise-green text-brand-dark-green scale-100"
              : "bg-brand-light-surface text-brand-warm-dark hover:scale-105 active:scale-95"
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}





export function Calculator() {
  const {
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
  } = useCalculator()

  const [showZigzag, setShowZigzag] = useState(false)

  const steps = [
    { number: 1, label: 'Basic Info', icon: User },
    { number: 2, label: 'Measurements', icon: Ruler },
    { number: 3, label: 'Activity', icon: Activity },
  ]

  return (
    <div id="calculator" className="max-w-3xl mx-auto">
      <div className="card p-6 sm:p-8 lg:p-12">
        {/* Progress bar */}
        <div className="h-2 bg-brand-light-surface rounded-full mb-8 sm:mb-10 overflow-hidden">
          <motion.div
            className="h-full bg-brand-wise-green rounded-full shadow-sm"
            initial={{ width: 0 }}
            animate={{ width: `${showResults ? 100 : (currentStep / 3) * 100}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </div>

        {!showResults ? (
          <div>
            <Stepper steps={steps} currentStep={currentStep} completed={showResults} />

            {currentStep === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-center mb-10">
                  <h2 className="text-3xl sm:text-4xl font-black text-brand-near-black mb-3">Basic Information</h2>
                  <p className="text-base sm:text-lg text-brand-warm-dark">Let's start with your details</p>
                </div>

                <div className="max-w-md mx-auto space-y-8">
                  <FormButtonGroup
                    label="Gender"
                    value={formData.gender}
                    onChange={(value) => updateFormData({ gender: value as 'male' | 'female' })}
                    options={[
                      { value: 'male', label: 'Male', icon: <User className="w-5 h-5" /> },
                      { value: 'female', label: 'Female', icon: <User className="w-5 h-5" /> },
                    ]}
                  />

                  <FormInput
                    label="Age (years)"
                    value={formData.age}
                    onChange={(value) => updateFormData({ age: value })}
                    placeholder="Enter your age"
                    error={errors.age}
                    min={15}
                    max={80}
                    suffix="years"
                  />
                </div>
              </motion.div>
            )}

            {currentStep === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-center mb-10">
                  <h2 className="text-3xl sm:text-4xl font-black text-brand-near-black mb-3">Body Measurements</h2>
                  <p className="text-base sm:text-lg text-brand-warm-dark">Enter your height and weight</p>
                </div>

                <div className="max-w-md mx-auto space-y-8">
                  <UnitTabs value={unitSystem} onChange={setUnitSystem} />

                  {unitSystem === 'metric' && (
                    <>
                      <FormInput
                        label="Height"
                        value={formData.heightCm}
                        onChange={(value) => updateFormData({ heightCm: value })}
                        placeholder="170"
                        error={errors.height}
                        min={100}
                        max={250}
                        suffix="cm"
                      />
                      <FormInput
                        label="Weight"
                        value={formData.weightKg}
                        onChange={(value) => updateFormData({ weightKg: value })}
                        placeholder="70"
                        error={errors.weight}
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
                        value={formData.heightCm}
                        onChange={(value) => updateFormData({ heightCm: value })}
                        placeholder="170"
                        error={errors.height}
                        min={100}
                        max={250}
                        suffix="cm"
                      />
                      <div className="grid grid-cols-2 gap-4">
                        <FormInput
                          label="Weight (Stones)"
                          value={formData.weightSt}
                          onChange={(value) => updateFormData({ weightSt: value })}
                          placeholder="11"
                          error={errors.weight}
                          min={5}
                          max={50}
                          suffix="st"
                        />
                        <FormInput
                          label="Weight (Pounds)"
                          value={formData.weightLbsUk}
                          onChange={(value) => updateFormData({ weightLbsUk: value })}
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
                          label="Height (Feet)"
                          value={formData.heightFt}
                          onChange={(value) => updateFormData({ heightFt: value })}
                          placeholder="5"
                          error={errors.height}
                          min={3}
                          max={8}
                          suffix="ft"
                        />
                        <FormInput
                          label="Height (Inches)"
                          value={formData.heightIn}
                          onChange={(value) => updateFormData({ heightIn: value })}
                          placeholder="9"
                          min={0}
                          max={11}
                          suffix="in"
                        />
                      </div>
                      <FormInput
                        label="Weight"
                        value={formData.weightLbs}
                        onChange={(value) => updateFormData({ weightLbs: value })}
                        placeholder="154"
                        error={errors.weight}
                        min={66}
                        max={660}
                        suffix="lbs"
                      />
                    </>
                  )}
                </div>
              </motion.div>
            )}

            {currentStep === 3 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-center mb-10">
                  <h2 className="text-3xl sm:text-4xl font-black text-brand-near-black mb-3">Activity & Preferences</h2>
                  <p className="text-base sm:text-lg text-brand-warm-dark">Tell us about your lifestyle</p>
                </div>

                <div className="max-w-md mx-auto space-y-8">
                  <FormField label="Activity Level">
                    <select
                      className="select"
                      value={formData.activityLevel}
                      onChange={(e) => updateFormData({ activityLevel: parseFloat(e.target.value) })}
                    >
                      {ACTIVITY_LEVELS.map((level) => (
                        <option key={level.value} value={level.value}>{level.label}</option>
                      ))}
                    </select>
                  </FormField>

                  <FormField label="BMR Formula">
                    <select
                      className="select"
                      value={formData.formula}
                      onChange={(e) => updateFormData({ formula: e.target.value as 'mifflin' | 'harris' | 'katch' })}
                    >
                      <option value="mifflin">Mifflin-St Jeor (recommended)</option>
                      <option value="harris">Revised Harris-Benedict</option>
                      <option value="katch">Katch-McArdle</option>
                    </select>
                  </FormField>

                  {formData.formula === 'katch' && (
                    <FormInput
                      label="Body Fat Percentage"
                      value={formData.bodyFat || 0}
                      onChange={(value) => updateFormData({ bodyFat: value })}
                      placeholder="20"
                      error={errors.bodyFat}
                      min={3}
                      max={60}
                      suffix="%"
                    />
                  )}

                  <FormField label="Results Unit">
                    <select
                      className="select"
                      value={formData.resultUnit}
                      onChange={(e) => updateFormData({ resultUnit: e.target.value as 'kcal' | 'kJ' })}
                    >
                      <option value="kcal">Calories (kcal)</option>
                      <option value="kJ">Kilojoules (kJ)</option>
                    </select>
                  </FormField>
                </div>
              </motion.div>
            )}

            <div className="flex gap-4 mt-12 max-w-md mx-auto">
              {currentStep > 1 && (
                <button
                  onClick={prevStep}
                  className="px-6 py-4 rounded-xl border-2 border-brand-warm-light text-brand-near-black text-base font-bold hover:bg-brand-light-surface hover:border-brand-warm-dark transition-all duration-200 flex items-center gap-2"
                >
                  <ChevronLeft className="w-5 h-5" />
                  Back
                </button>
              )}
              <button
                onClick={nextStep}
                className="flex-1 py-4 px-8 rounded-xl bg-brand-wise-green text-brand-dark-green text-base font-bold hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-brand-wise-green/20"
              >
                {currentStep === 3 ? (
                  <>
                    <Zap className="w-4 h-4 sm:w-5 sm:h-5" />
                    Calculate Now
                  </>
                ) : (
                  <>
                    Continue
                    <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </>
                )}
              </button>
            </div>
          </div>
        ) : (
          <div className="p-0 sm:p-4 lg:p-8">
            {results && (
              <>
                {/* Main Result Card */}
                <div className="bg-brand-wise-green rounded-2xl p-6 sm:p-8 text-center mb-6 sm:mb-8">
                  <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-brand-dark-green/20 rounded-full mb-3 sm:mb-4">
                    <Zap className="w-6 h-6 sm:w-8 sm:h-8 text-brand-dark-green" />
                  </div>
                  <p className="text-brand-dark-green text-xs sm:text-sm font-medium mb-2">Your Daily Calorie Needs</p>
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-dark-green mb-2">
                    {formatNumber(formData.resultUnit === 'kJ' ? kcalToKj(results.tdee) : results.tdee)}
                    <span className="text-base sm:text-xl font-normal text-brand-dark-green/80 ml-2">
                      {formData.resultUnit === 'kJ' ? 'kJ' : 'kcal'}
                    </span>
                  </div>
                  <p className="text-brand-dark-green/80 text-xs sm:text-sm">Total Daily Energy Expenditure (TDEE)</p>
                </div>

                {/* BMR Card */}
                <div className="bg-brand-light-surface rounded-xl p-4 sm:p-5 mb-4 sm:mb-6 flex items-center gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-brand-light-mint rounded-full flex items-center justify-center flex-shrink-0">
                    <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-brand-dark-green" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs sm:text-sm text-brand-warm-dark font-medium">Basal Metabolic Rate (BMR)</p>
                    <p className="text-xl sm:text-2xl font-bold text-brand-near-black">
                      {formatNumber(formData.resultUnit === 'kJ' ? kcalToKj(results.bmr) : results.bmr)}
                      <span className="text-sm font-normal text-brand-warm-dark ml-1">{formData.resultUnit}</span>
                    </p>
                  </div>
                </div>

                {/* Goals Section */}
                <h3 className="text-base sm:text-lg font-bold text-brand-near-black mb-3 sm:mb-4 flex items-center gap-2">
                  <Target className="w-5 h-5 text-brand-wise-green" />
                  Calorie Goals
                </h3>

                <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                  <ResultRow
                    label="Mild Weight Loss"
                    subtitle="-250 cal/day"
                    value={results.mildLoss}
                    unit={formData.resultUnit}
                    icon={TrendingDown}
                    iconColor="text-blue-500"
                    bgColor="bg-blue-50"
                  />
                  <ResultRow
                    label="NHS Recommended"
                    subtitle="-600 cal/day"
                    value={results.nhsLoss}
                    unit={formData.resultUnit}
                    icon={Target}
                    iconColor="text-brand-dark-green"
                    bgColor="bg-brand-light-mint"
                    highlight
                  />
                  <ResultRow
                    label="Extreme Weight Loss"
                    subtitle="-1000 cal/day"
                    value={results.extremeLoss}
                    unit={formData.resultUnit}
                    icon={TrendingDown}
                    iconColor="text-red-500"
                    bgColor="bg-red-50"
                  />
                  <ResultRow
                    label="Mild Weight Gain"
                    subtitle="+250 cal/day"
                    value={results.mildGain}
                    unit={formData.resultUnit}
                    icon={TrendingUp}
                    iconColor="text-purple-500"
                    bgColor="bg-purple-50"
                  />
                </div>

                {/* Zigzag Section */}
                <div className="border-2 border-brand-warm-light rounded-xl mb-4 sm:mb-6 overflow-hidden">
                  <button
                    onClick={() => setShowZigzag(!showZigzag)}
                    className="w-full flex items-center justify-between p-4 sm:p-5 text-left hover:bg-brand-light-surface transition-colors"
                  >
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Activity className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-sm sm:text-base font-semibold text-brand-near-black block">Zigzag Calorie Cycling</span>
                        <span className="text-xs sm:text-sm text-brand-warm-dark hidden sm:block">Alternate higher and lower calorie days</span>
                      </div>
                    </div>
                    <ChevronRight className={cn("w-5 h-5 text-brand-gray transition-transform duration-200", showZigzag && "rotate-90")} />
                  </button>
                  {showZigzag && (
                    <div className="px-4 pb-4 sm:px-5 sm:pb-5">
                      <ZigzagTable schedule={buildZigzag(results.nhsLoss, results.tdee, new Set([0, 3, 6]))} unit={formData.resultUnit} />
                    </div>
                  )}
                </div>

                <button
                  onClick={reset}
                  className="w-full py-3 sm:py-3.5 px-4 sm:px-6 rounded-xl border-2 border-brand-warm-light text-brand-near-black text-sm sm:text-base font-semibold hover:bg-brand-light-surface transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-4 h-4 sm:w-5 sm:h-5" />
                  Calculate Again
                </button>

                {/* What to Do Next Section */}
                <WhatToDoNext />

              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

function ResultRow({
  label,
  subtitle,
  value,
  unit,
  icon: Icon,
  iconColor,
  bgColor,
  highlight
}: {
  label: string
  subtitle: string
  value: number
  unit: 'kcal' | 'kJ'
  icon: React.ComponentType<{ className?: string }>
  iconColor: string
  bgColor: string
  highlight?: boolean
}) {
  const displayValue = unit === 'kJ' ? kcalToKj(value) : value
  return (
    <div className={cn(
      "flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl transition-all",
      highlight ? "bg-brand-light-mint border-2 border-brand-wise-green" : bgColor
    )}>
      <div className={cn("w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center flex-shrink-0", highlight ? "bg-brand-wise-green/30" : "bg-white/80")}>
        <Icon className={cn("w-4 h-4 sm:w-5 sm:h-5", highlight ? "text-brand-dark-green" : iconColor)} />
      </div>
      <div className="flex-1 min-w-0">
        <p className={cn("text-sm sm:text-base font-semibold", highlight ? "text-brand-dark-green" : "text-brand-near-black")}>{label}</p>
        <p className={cn("text-xs sm:text-sm", highlight ? "text-brand-dark-green/80" : "text-brand-warm-dark")}>{subtitle}</p>
      </div>
      <div className="text-right flex-shrink-0">
        <div>
          <span className={cn("text-base sm:text-xl font-bold", highlight ? "text-brand-dark-green" : "text-brand-near-black")}>
            {formatNumber(displayValue)}
          </span>
          <span className={cn("text-xs sm:text-sm ml-1", highlight ? "text-brand-dark-green/80" : "text-brand-warm-dark")}>{unit}</span>
        </div>
        {highlight && <p className="text-xs text-brand-dark-green font-medium mt-0.5">Recommended</p>}
      </div>
    </div>
  )
}

function ZigzagTable({ schedule, unit }: { schedule: number[]; unit: 'kcal' | 'kJ' }) {
  return (
    <div className="bg-brand-light-surface rounded-xl overflow-hidden">
      <table className="w-full text-xs sm:text-sm">
        <thead>
          <tr className="bg-brand-warm-light/30">
            <th className="text-left py-2 sm:py-3 px-3 sm:px-4 font-semibold text-brand-near-black">Day</th>
            <th className="text-right py-2 sm:py-3 px-3 sm:px-4 font-semibold text-brand-near-black">Calories</th>
          </tr>
        </thead>
        <tbody>
          {schedule.map((cal, index) => (
            <tr key={index} className="border-t border-brand-warm-light">
              <td className="py-2 sm:py-3 px-3 sm:px-4 text-brand-warm-dark font-medium">{DAYS[index]}</td>
              <td className="py-2 sm:py-3 px-3 sm:px-4 text-right font-bold text-brand-near-black">
                {formatNumber(unit === 'kJ' ? kcalToKj(cal) : cal)}
                <span className="font-normal text-brand-warm-dark ml-1">{unit}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
