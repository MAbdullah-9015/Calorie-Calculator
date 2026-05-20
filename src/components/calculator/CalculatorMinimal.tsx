'use client'

import { ChevronRight, ChevronLeft, RotateCcw, User, Ruler, Activity, Zap, TrendingDown, TrendingUp, Target, Heart } from 'lucide-react'
import { useCalculator, UnitSystem } from '@/hooks/useCalculator'
import { cn, ACTIVITY_LEVELS, formatNumber, kcalToKj, buildZigzag, DAYS } from '@/lib/utils'
import { useState } from 'react'
import { WhatToDoNext } from './WhatToDoNext'
import { FormInput, FormButtonGroup, FormField } from '../ui/FormComponents'
import { motion } from 'framer-motion'

function UnitTabs({ value, onChange }: { value: UnitSystem; onChange: (v: UnitSystem) => void }) {
  const tabs: { value: UnitSystem; label: string }[] = [
    { value: 'metric', label: 'Metric' },
    { value: 'uk', label: 'UK' },
    { value: 'imperial', label: 'US' },
  ]

  return (
    <div className="grid grid-cols-3 gap-1.5 mb-3 bg-brand-light-surface p-1 rounded-lg">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          onClick={() => onChange(tab.value)}
          className={cn(
            "py-1.5 px-2 rounded text-xs font-semibold transition-all duration-200",
            value === tab.value
              ? "bg-white text-brand-dark-green shadow-sm"
              : "text-brand-warm-dark hover:text-brand-near-black"
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}

function StepIndicator({ currentStep, totalSteps }: { currentStep: number; totalSteps: number }) {
  return (
    <div className="flex items-center justify-center gap-1.5 mb-4">
      {[...Array(totalSteps)].map((_, index) => (
        <div
          key={index}
          className={cn(
            "h-1 rounded-full transition-all duration-300",
            index + 1 === currentStep ? "w-8 bg-brand-wise-green" : "w-1 bg-brand-warm-light"
          )}
        />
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

  return (
    <div id="calculator" className="w-full">
      <div className="bg-white rounded-lg border border-brand-warm-light shadow-sm p-3 sm:p-4">
        {!showResults ? (
          <div>
            <StepIndicator currentStep={currentStep} totalSteps={3} />

            {currentStep === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-center mb-3">
                  <h2 className="text-base sm:text-lg font-bold text-brand-near-black mb-0.5">Basic Info</h2>
                  <p className="text-xs text-brand-warm-dark">Your details</p>
                </div>

                <div className="max-w-md mx-auto space-y-3">
                  <FormButtonGroup
                    label="Gender"
                    value={formData.gender}
                    onChange={(value) => updateFormData({ gender: value as 'male' | 'female' })}
                    options={[
                      { value: 'male', label: 'Male', icon: <User className="w-4 h-4" /> },
                      { value: 'female', label: 'Female', icon: <User className="w-4 h-4" /> },
                    ]}
                  />

                  <FormInput
                    label="Age"
                    value={formData.age}
                    onChange={(value) => updateFormData({ age: value })}
                    placeholder="25"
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
                <div className="text-center mb-3">
                  <h2 className="text-base sm:text-lg font-bold text-brand-near-black mb-0.5">Measurements</h2>
                  <p className="text-xs text-brand-warm-dark">Height & weight</p>
                </div>

                <div className="max-w-md mx-auto space-y-3">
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
                      <div className="grid grid-cols-2 gap-2">
                        <FormInput
                          label="Stones"
                          value={formData.weightSt}
                          onChange={(value) => updateFormData({ weightSt: value })}
                          placeholder="11"
                          error={errors.weight}
                          min={5}
                          max={50}
                          suffix="st"
                        />
                        <FormInput
                          label="Pounds"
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
                      <div className="grid grid-cols-2 gap-2">
                        <FormInput
                          label="Feet"
                          value={formData.heightFt}
                          onChange={(value) => updateFormData({ heightFt: value })}
                          placeholder="5"
                          error={errors.height}
                          min={3}
                          max={8}
                          suffix="ft"
                        />
                        <FormInput
                          label="Inches"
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
                <div className="text-center mb-3">
                  <h2 className="text-base sm:text-lg font-bold text-brand-near-black mb-0.5">Activity</h2>
                  <p className="text-xs text-brand-warm-dark">Lifestyle & preferences</p>
                </div>

                <div className="max-w-md mx-auto space-y-3">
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
                      <option value="harris">Harris-Benedict</option>
                      <option value="katch">Katch-McArdle</option>
                    </select>
                  </FormField>

                  {formData.formula === 'katch' && (
                    <FormInput
                      label="Body Fat %"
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

            <div className="flex gap-2 mt-4 max-w-md mx-auto">
              {currentStep > 1 && (
                <button
                  onClick={prevStep}
                  className="px-3 py-2 rounded-lg border border-brand-warm-light text-brand-near-black text-xs font-semibold hover:bg-brand-light-surface transition-all duration-200 flex items-center gap-1"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  Back
                </button>
              )}
              <button
                onClick={nextStep}
                className="flex-1 py-2 px-4 rounded-lg bg-brand-wise-green text-brand-dark-green text-xs font-semibold hover:scale-[1.01] active:scale-[0.99] transition-all duration-200 flex items-center justify-center gap-1 shadow-md shadow-brand-wise-green/20"
              >
                {currentStep === 3 ? (
                  <>
                    <Zap className="w-3.5 h-3.5" />
                    Calculate
                  </>
                ) : (
                  <>
                    Continue
                    <ChevronRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
          </div>
        ) : (
          <div>
            {results && (
              <>
                {/* Main Result */}
                <div className="bg-brand-wise-green rounded-lg p-4 text-center mb-3">
                  <div className="inline-flex items-center justify-center w-9 h-9 bg-brand-dark-green/20 rounded-full mb-2">
                    <Zap className="w-4 h-4 text-brand-dark-green" />
                  </div>
                  <p className="text-brand-dark-green text-xs font-medium mb-1">Daily Calorie Needs</p>
                  <div className="text-3xl font-bold text-brand-dark-green mb-1">
                    {formatNumber(formData.resultUnit === 'kJ' ? kcalToKj(results.tdee) : results.tdee)}
                    <span className="text-base font-normal text-brand-dark-green/80 ml-1">
                      {formData.resultUnit === 'kJ' ? 'kJ' : 'kcal'}
                    </span>
                  </div>
                  <p className="text-brand-dark-green/80 text-xs">TDEE</p>
                </div>

                {/* BMR */}
                <div className="bg-brand-light-surface rounded-lg p-3 mb-3 flex items-center gap-2">
                  <div className="w-8 h-8 bg-brand-light-mint rounded-full flex items-center justify-center flex-shrink-0">
                    <Heart className="w-4 h-4 text-brand-dark-green" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-brand-warm-dark font-medium">BMR</p>
                    <p className="text-base font-bold text-brand-near-black">
                      {formatNumber(formData.resultUnit === 'kJ' ? kcalToKj(results.bmr) : results.bmr)}
                      <span className="text-xs font-normal text-brand-warm-dark ml-1">{formData.resultUnit}</span>
                    </p>
                  </div>
                </div>

                {/* Goals */}
                <h3 className="text-xs font-bold text-brand-near-black mb-2 flex items-center gap-1">
                  <Target className="w-3.5 h-3.5 text-brand-wise-green" />
                  Calorie Goals
                </h3>

                <div className="space-y-1.5 mb-3">
                  <ResultRow
                    label="Mild Loss"
                    subtitle="-250/day"
                    value={results.mildLoss}
                    unit={formData.resultUnit}
                    icon={TrendingDown}
                    iconColor="text-blue-500"
                    bgColor="bg-blue-50"
                  />
                  <ResultRow
                    label="NHS Recommended"
                    subtitle="-600/day"
                    value={results.nhsLoss}
                    unit={formData.resultUnit}
                    icon={Target}
                    iconColor="text-brand-dark-green"
                    bgColor="bg-brand-light-mint"
                    highlight
                  />
                  <ResultRow
                    label="Extreme Loss"
                    subtitle="-1000/day"
                    value={results.extremeLoss}
                    unit={formData.resultUnit}
                    icon={TrendingDown}
                    iconColor="text-red-500"
                    bgColor="bg-red-50"
                  />
                  <ResultRow
                    label="Mild Gain"
                    subtitle="+250/day"
                    value={results.mildGain}
                    unit={formData.resultUnit}
                    icon={TrendingUp}
                    iconColor="text-purple-500"
                    bgColor="bg-purple-50"
                  />
                </div>

                {/* Zigzag */}
                <div className="border border-brand-warm-light rounded-lg mb-3 overflow-hidden">
                  <button
                    onClick={() => setShowZigzag(!showZigzag)}
                    className="w-full flex items-center justify-between p-2.5 text-left hover:bg-brand-light-surface transition-colors"
                  >
                    <div className="flex items-center gap-1.5">
                      <div className="w-6 h-6 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Activity className="w-3 h-3 text-amber-600" />
                      </div>
                      <span className="text-xs font-semibold text-brand-near-black">Zigzag Cycling</span>
                    </div>
                    <ChevronRight className={cn("w-3.5 h-3.5 text-brand-gray transition-transform duration-200", showZigzag && "rotate-90")} />
                  </button>
                  {showZigzag && (
                    <div className="px-2.5 pb-2.5">
                      <ZigzagTable schedule={buildZigzag(results.nhsLoss, results.tdee, new Set([0, 3, 6]))} unit={formData.resultUnit} />
                    </div>
                  )}
                </div>

                <button
                  onClick={reset}
                  className="w-full py-2 px-3 rounded-lg border border-brand-warm-light text-brand-near-black text-xs font-semibold hover:bg-brand-light-surface transition-all duration-200 flex items-center justify-center gap-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Calculate Again
                </button>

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
      "flex items-center gap-2 p-2 rounded-lg transition-all",
      highlight ? "bg-brand-light-mint border border-brand-wise-green" : bgColor
    )}>
      <div className={cn("w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0", highlight ? "bg-brand-wise-green/30" : "bg-white/80")}>
        <Icon className={cn("w-3.5 h-3.5", highlight ? "text-brand-dark-green" : iconColor)} />
      </div>
      <div className="flex-1 min-w-0">
        <p className={cn("text-xs font-semibold", highlight ? "text-brand-dark-green" : "text-brand-near-black")}>{label}</p>
        <p className={cn("text-xs", highlight ? "text-brand-dark-green/80" : "text-brand-warm-dark")}>{subtitle}</p>
      </div>
      <div className="text-right flex-shrink-0">
        <span className={cn("text-sm font-bold", highlight ? "text-brand-dark-green" : "text-brand-near-black")}>
          {formatNumber(displayValue)}
        </span>
        <span className={cn("text-xs ml-0.5", highlight ? "text-brand-dark-green/80" : "text-brand-warm-dark")}>{unit}</span>
      </div>
    </div>
  )
}

function ZigzagTable({ schedule, unit }: { schedule: number[]; unit: 'kcal' | 'kJ' }) {
  return (
    <div className="bg-brand-light-surface rounded-lg overflow-hidden">
      <table className="w-full text-xs">
        <thead>
          <tr className="bg-brand-warm-light/30">
            <th className="text-left py-1.5 px-2 font-semibold text-brand-near-black">Day</th>
            <th className="text-right py-1.5 px-2 font-semibold text-brand-near-black">Calories</th>
          </tr>
        </thead>
        <tbody>
          {schedule.map((cal, index) => (
            <tr key={index} className="border-t border-brand-warm-light">
              <td className="py-1.5 px-2 text-brand-warm-dark font-medium">{DAYS[index]}</td>
              <td className="py-1.5 px-2 text-right font-bold text-brand-near-black">
                {formatNumber(unit === 'kJ' ? kcalToKj(cal) : cal)}
                <span className="font-normal text-brand-warm-dark ml-0.5">{unit}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
