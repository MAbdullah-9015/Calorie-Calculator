'use client'

import { ChevronRight, ChevronLeft, RotateCcw, User, Ruler, Activity, Zap, TrendingDown, TrendingUp, Scale, Heart, Check, Flame } from 'lucide-react'
import { useCalculator, UnitSystem } from '@/hooks/useCalculator'
import { cn, ACTIVITY_LEVELS, formatNumber, kcalToKj, buildZigzag, DAYS } from '@/lib/utils'
import { useState } from 'react'
import { AfterCalculatorProducts } from '@/components/products/AfterCalculatorProducts'

function UnitTabs({ value, onChange }: { value: UnitSystem; onChange: (v: UnitSystem) => void }) {
  const tabs: { value: UnitSystem; label: string }[] = [
    { value: 'metric', label: 'Metric' },
    { value: 'uk', label: 'Stones/Lbs' },
    { value: 'imperial', label: 'US Units' },
  ]

  return (
    <div className="flex bg-charcoal-800 rounded-2xl p-1.5 mb-6">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          onClick={() => onChange(tab.value)}
          className={cn(
            "flex-1 py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-200",
            value === tab.value
              ? "bg-coral-400 text-white shadow-lg"
              : "text-charcoal-400 hover:text-white"
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}

function FormField({ label, error, children, dark = false }: { label: string; error?: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <div className="mb-5">
      <label className={cn("block text-sm font-semibold mb-2", dark ? "text-charcoal-300" : "text-charcoal-700")}>{label}</label>
      {children}
      {error && <p className="mt-2 text-sm text-coral-400 flex items-center gap-1"><span className="inline-block w-1.5 h-1.5 bg-coral-400 rounded-full"></span>{error}</p>}
    </div>
  )
}

function StepIndicator({ currentStep, showResults }: { currentStep: number; showResults: boolean }) {
  const steps = [
    { num: 1, label: 'Info', icon: User },
    { num: 2, label: 'Body', icon: Ruler },
    { num: 3, label: 'Activity', icon: Activity },
  ]

  return (
    <div className="flex items-center justify-between mb-8 px-2">
      {steps.map((step, index) => {
        const Icon = step.icon
        const isActive = currentStep === step.num
        const isCompleted = currentStep > step.num || showResults

        return (
          <div key={step.num} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 border-2",
                  isCompleted
                    ? "bg-coral-400 border-coral-400 text-white"
                    : isActive
                    ? "bg-coral-400/10 border-coral-400 text-coral-400"
                    : "bg-charcoal-800 border-charcoal-700 text-charcoal-500"
                )}
              >
                {isCompleted ? <Check className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
              </div>
              <span
                className={cn(
                  "text-xs mt-2 font-medium transition-colors",
                  isActive || isCompleted ? "text-coral-400" : "text-charcoal-500"
                )}
              >
                {step.label}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div
                className={cn(
                  "w-12 sm:w-16 h-0.5 mx-1 sm:mx-2 mt-[-20px] transition-colors rounded-full",
                  currentStep > step.num || showResults ? "bg-coral-400" : "bg-charcoal-700"
                )}
              />
            )}
          </div>
        )
      })}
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
    <div id="calculator" className="max-w-xl mx-auto">
      <div className="bg-charcoal-900 rounded-3xl shadow-2xl overflow-hidden">
        {/* Progress bar */}
        <div className="h-1.5 bg-charcoal-800">
          <div
            className="h-full bg-gradient-to-r from-coral-400 to-coral-500 transition-all duration-500 ease-out rounded-full"
            style={{ width: `${showResults ? 100 : (currentStep / 3) * 100}%` }}
          />
        </div>

        {!showResults ? (
          <div className="p-6 sm:p-8">
            <StepIndicator currentStep={currentStep} showResults={showResults} />

            {currentStep === 1 && (
              <div className="animate-fadeIn">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-coral-400/20 rounded-full mb-4">
                    <User className="w-8 h-8 text-coral-400" />
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-2">Basic Information</h2>
                  <p className="text-charcoal-400">Let us get to know you better</p>
                </div>

                <FormField label="Gender" dark>
                  <div className="grid grid-cols-2 gap-4">
                    {(['male', 'female'] as const).map((gender) => (
                      <button
                        key={gender}
                        type="button"
                        onClick={() => updateFormData({ gender })}
                        className={cn(
                          "py-4 px-6 rounded-2xl border-2 text-base font-semibold transition-all duration-200 capitalize min-h-[56px]",
                          formData.gender === gender
                            ? "border-coral-400 bg-coral-400/10 text-coral-400 shadow-lg shadow-coral-400/20"
                            : "border-charcoal-700 text-charcoal-300 hover:border-charcoal-600 hover:bg-charcoal-800"
                        )}
                      >
                        {gender === 'male' ? '👨 Male' : '👩 Female'}
                      </button>
                    ))}
                  </div>
                </FormField>

                <FormField label="Age" error={errors.age} dark>
                  <input
                    type="number"
                    className={cn(
                      "w-full px-4 py-4 rounded-2xl border-2 text-base transition-all duration-200 focus:outline-none bg-charcoal-800 text-white placeholder:text-charcoal-500",
                      errors.age
                        ? "border-coral-400 focus:border-coral-500"
                        : "border-charcoal-700 focus:border-coral-400 focus:bg-charcoal-800"
                    )}
                    value={formData.age || ''}
                    onChange={(e) => updateFormData({ age: parseInt(e.target.value) || 0 })}
                    placeholder="Enter your age"
                  />
                </FormField>
              </div>
            )}

            {currentStep === 2 && (
              <div className="animate-fadeIn">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-lavender-400/20 rounded-full mb-4">
                    <Ruler className="w-8 h-8 text-lavender-400" />
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-2">Body Measurements</h2>
                  <p className="text-charcoal-400">Enter your height and weight</p>
                </div>

                <UnitTabs value={unitSystem} onChange={setUnitSystem} />

                {unitSystem === 'metric' && (
                  <>
                    <FormField label="Height (cm)" error={errors.height} dark>
                      <input
                        type="number"
                        className={cn(
                          "w-full px-4 py-4 rounded-2xl border-2 text-base transition-all duration-200 focus:outline-none bg-charcoal-800 text-white placeholder:text-charcoal-500",
                          errors.height
                            ? "border-coral-400 focus:border-coral-500"
                            : "border-charcoal-700 focus:border-coral-400"
                        )}
                        value={formData.heightCm || ''}
                        onChange={(e) => updateFormData({ heightCm: parseFloat(e.target.value) || 0 })}
                        placeholder="e.g. 170"
                      />
                    </FormField>
                    <FormField label="Weight (kg)" error={errors.weight} dark>
                      <input
                        type="number"
                        className={cn(
                          "w-full px-4 py-4 rounded-2xl border-2 text-base transition-all duration-200 focus:outline-none bg-charcoal-800 text-white placeholder:text-charcoal-500",
                          errors.weight
                            ? "border-coral-400 focus:border-coral-500"
                            : "border-charcoal-700 focus:border-coral-400"
                        )}
                        value={formData.weightKg || ''}
                        onChange={(e) => updateFormData({ weightKg: parseFloat(e.target.value) || 0 })}
                        placeholder="e.g. 70"
                      />
                    </FormField>
                  </>
                )}

                {unitSystem === 'uk' && (
                  <>
                    <FormField label="Height (cm)" error={errors.height} dark>
                      <input
                        type="number"
                        className={cn(
                          "w-full px-4 py-4 rounded-2xl border-2 text-base transition-all duration-200 focus:outline-none bg-charcoal-800 text-white placeholder:text-charcoal-500",
                          errors.height
                            ? "border-coral-400 focus:border-coral-500"
                            : "border-charcoal-700 focus:border-coral-400"
                        )}
                        value={formData.heightCm || ''}
                        onChange={(e) => updateFormData({ heightCm: parseFloat(e.target.value) || 0 })}
                        placeholder="e.g. 170"
                      />
                    </FormField>
                    <FormField label="Weight" error={errors.weight} dark>
                      <div className="grid grid-cols-2 gap-4">
                        <input
                          type="number"
                          className={cn(
                            "w-full px-4 py-4 rounded-2xl border-2 text-base transition-all duration-200 focus:outline-none bg-charcoal-800 text-white placeholder:text-charcoal-500",
                            errors.weight
                              ? "border-coral-400 focus:border-coral-500"
                              : "border-charcoal-700 focus:border-coral-400"
                          )}
                          value={formData.weightSt || ''}
                          onChange={(e) => updateFormData({ weightSt: parseInt(e.target.value) || 0 })}
                          placeholder="Stones"
                        />
                        <input
                          type="number"
                          className={cn(
                            "w-full px-4 py-4 rounded-2xl border-2 text-base transition-all duration-200 focus:outline-none bg-charcoal-800 text-white placeholder:text-charcoal-500",
                            errors.weight
                              ? "border-coral-400 focus:border-coral-500"
                              : "border-charcoal-700 focus:border-coral-400"
                          )}
                          value={formData.weightLbsUk || ''}
                          onChange={(e) => updateFormData({ weightLbsUk: parseFloat(e.target.value) || 0 })}
                          placeholder="Pounds"
                        />
                      </div>
                    </FormField>
                  </>
                )}

                {unitSystem === 'imperial' && (
                  <>
                    <FormField label="Height" error={errors.height} dark>
                      <div className="grid grid-cols-2 gap-4">
                        <input
                          type="number"
                          className={cn(
                            "w-full px-4 py-4 rounded-2xl border-2 text-base transition-all duration-200 focus:outline-none bg-charcoal-800 text-white placeholder:text-charcoal-500",
                            errors.height
                              ? "border-coral-400 focus:border-coral-500"
                              : "border-charcoal-700 focus:border-coral-400"
                          )}
                          value={formData.heightFt || ''}
                          onChange={(e) => updateFormData({ heightFt: parseInt(e.target.value) || 0 })}
                          placeholder="Feet"
                        />
                        <input
                          type="number"
                          className={cn(
                            "w-full px-4 py-4 rounded-2xl border-2 text-base transition-all duration-200 focus:outline-none bg-charcoal-800 text-white placeholder:text-charcoal-500",
                            errors.height
                              ? "border-coral-400 focus:border-coral-500"
                              : "border-charcoal-700 focus:border-coral-400"
                          )}
                          value={formData.heightIn || ''}
                          onChange={(e) => updateFormData({ heightIn: parseInt(e.target.value) || 0 })}
                          placeholder="Inches"
                        />
                      </div>
                    </FormField>
                    <FormField label="Weight (lbs)" error={errors.weight} dark>
                      <input
                        type="number"
                        className={cn(
                          "w-full px-4 py-4 rounded-2xl border-2 text-base transition-all duration-200 focus:outline-none bg-charcoal-800 text-white placeholder:text-charcoal-500",
                          errors.weight
                            ? "border-coral-400 focus:border-coral-500"
                            : "border-charcoal-700 focus:border-coral-400"
                        )}
                        value={formData.weightLbs || ''}
                        onChange={(e) => updateFormData({ weightLbs: parseFloat(e.target.value) || 0 })}
                        placeholder="e.g. 154"
                      />
                    </FormField>
                  </>
                )}
              </div>
            )}

            {currentStep === 3 && (
              <div className="animate-fadeIn">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-sunshine-400/20 rounded-full mb-4">
                    <Activity className="w-8 h-8 text-sunshine-400" />
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-2">Activity Level</h2>
                  <p className="text-charcoal-400">Tell us about your lifestyle</p>
                </div>

                <FormField label="Activity Level" dark>
                  <select
                    className="w-full px-4 py-4 rounded-2xl border-2 border-charcoal-700 text-base transition-all duration-200 focus:outline-none focus:border-coral-400 bg-charcoal-800 text-white"
                    value={formData.activityLevel}
                    onChange={(e) => updateFormData({ activityLevel: parseFloat(e.target.value) })}
                  >
                    {ACTIVITY_LEVELS.map((level) => (
                      <option key={level.value} value={level.value}>{level.label}</option>
                    ))}
                  </select>
                </FormField>

                <FormField label="BMR Formula" dark>
                  <select
                    className="w-full px-4 py-4 rounded-2xl border-2 border-charcoal-700 text-base transition-all duration-200 focus:outline-none focus:border-coral-400 bg-charcoal-800 text-white"
                    value={formData.formula}
                    onChange={(e) => updateFormData({ formula: e.target.value as 'mifflin' | 'harris' | 'katch' })}
                  >
                    <option value="mifflin">Mifflin-St Jeor (recommended)</option>
                    <option value="harris">Revised Harris-Benedict</option>
                    <option value="katch">Katch-McArdle</option>
                  </select>
                </FormField>

                {formData.formula === 'katch' && (
                  <FormField label="Body Fat %" error={errors.bodyFat} dark>
                    <input
                      type="number"
                      className={cn(
                        "w-full px-4 py-4 rounded-2xl border-2 text-base transition-all duration-200 focus:outline-none bg-charcoal-800 text-white placeholder:text-charcoal-500",
                        errors.bodyFat
                          ? "border-coral-400 focus:border-coral-500"
                          : "border-charcoal-700 focus:border-coral-400"
                      )}
                      value={formData.bodyFat || ''}
                      onChange={(e) => updateFormData({ bodyFat: parseFloat(e.target.value) || null })}
                      placeholder="e.g. 20"
                    />
                  </FormField>
                )}

                <FormField label="Results Unit" dark>
                  <select
                    className="w-full px-4 py-4 rounded-2xl border-2 border-charcoal-700 text-base transition-all duration-200 focus:outline-none focus:border-coral-400 bg-charcoal-800 text-white"
                    value={formData.resultUnit}
                    onChange={(e) => updateFormData({ resultUnit: e.target.value as 'kcal' | 'kJ' })}
                  >
                    <option value="kcal">Calories (kcal)</option>
                    <option value="kJ">Kilojoules (kJ)</option>
                  </select>
                </FormField>
              </div>
            )}

            <div className="flex gap-4 mt-8">
              {currentStep > 1 && (
                <button
                  onClick={prevStep}
                  className="px-6 py-4 rounded-2xl border-2 border-charcoal-700 text-charcoal-300 font-semibold hover:border-charcoal-600 hover:bg-charcoal-800 transition-all duration-200 flex items-center gap-2"
                >
                  <ChevronLeft className="w-5 h-5" />
                  Back
                </button>
              )}
              <button
                onClick={nextStep}
                className="flex-1 py-4 px-6 rounded-2xl bg-coral-400 text-white font-semibold shadow-lg shadow-coral-400/30 hover:bg-coral-500 hover:shadow-xl hover:shadow-coral-500/40 transition-all duration-200 flex items-center justify-center gap-2 min-h-[56px]"
              >
                {currentStep === 3 ? (
                  <>
                    <Zap className="w-5 h-5" />
                    Calculate Now
                  </>
                ) : (
                  <>
                    Continue
                    <ChevronRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </div>
          </div>
        ) : (
          <div className="p-6 sm:p-8">
            {results && (
              <>
                {/* Main Result Card - Fitcalo inspired circular display */}
                <div className="bg-charcoal-800 rounded-3xl p-8 text-center mb-6 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-coral-400/10 rounded-full blur-2xl"></div>
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-lavender-400/10 rounded-full blur-2xl"></div>
                  
                  <p className="text-charcoal-400 text-sm font-medium mb-4">Count Your Daily Calories</p>
                  
                  {/* Circular progress display */}
                  <div className="relative inline-flex items-center justify-center w-40 h-40 mb-4">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="8" fill="none" className="text-charcoal-700" />
                      <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="8" fill="none" className="text-coral-400" strokeDasharray="440" strokeDashoffset="110" strokeLinecap="round" />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-4xl font-bold text-coral-400">
                        {formatNumber(formData.resultUnit === 'kJ' ? kcalToKj(results.tdee) : results.tdee)}
                      </span>
                      <span className="text-xs text-charcoal-400 uppercase tracking-wide">
                        {formData.resultUnit === 'kJ' ? 'KJ' : 'KCAL'} / DAY
                      </span>
                    </div>
                  </div>
                  
                  <p className="text-charcoal-300 text-sm">Total Daily Energy Expenditure</p>
                </div>

                {/* Macro-style cards - Fitcalo inspired */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                  <div className="bg-lavender-100 rounded-2xl p-4 text-center">
                    <div className="w-10 h-10 bg-lavender-300 rounded-full mx-auto mb-2 flex items-center justify-center">
                      <Heart className="w-5 h-5 text-lavender-700" />
                    </div>
                    <p className="text-xs text-lavender-600 font-medium mb-1">BMR</p>
                    <p className="text-lg font-bold text-lavender-800">
                      {formatNumber(formData.resultUnit === 'kJ' ? kcalToKj(results.bmr) : results.bmr)}
                    </p>
                  </div>
                  <div className="bg-sunshine-100 rounded-2xl p-4 text-center">
                    <div className="w-10 h-10 bg-sunshine-300 rounded-full mx-auto mb-2 flex items-center justify-center">
                      <Flame className="w-5 h-5 text-sunshine-700" />
                    </div>
                    <p className="text-xs text-sunshine-600 font-medium mb-1">TDEE</p>
                    <p className="text-lg font-bold text-sunshine-800">
                      {formatNumber(formData.resultUnit === 'kJ' ? kcalToKj(results.tdee) : results.tdee)}
                    </p>
                  </div>
                  <div className="bg-lime-100 rounded-2xl p-4 text-center">
                    <div className="w-10 h-10 bg-lime-300 rounded-full mx-auto mb-2 flex items-center justify-center">
                      <TrendingDown className="w-5 h-5 text-lime-700" />
                    </div>
                    <p className="text-xs text-lime-600 font-medium mb-1">NHS Goal</p>
                    <p className="text-lg font-bold text-lime-800">
                      {formatNumber(formData.resultUnit === 'kJ' ? kcalToKj(results.nhsLoss) : results.nhsLoss)}
                    </p>
                  </div>
                </div>

                {/* Goals Section */}
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <Scale className="w-5 h-5 text-coral-400" />
                  Calorie Goals
                </h3>

                <div className="space-y-3 mb-6">
                  <ResultRow
                    label="Mild Weight Loss"
                    subtitle="-250 cal/day"
                    value={results.mildLoss}
                    unit={formData.resultUnit}
                    icon={TrendingDown}
                    iconColor="text-lavender-500"
                    bgColor="bg-lavender-100"
                  />
                  <ResultRow
                    label="NHS Recommended"
                    subtitle="-600 cal/day"
                    value={results.nhsLoss}
                    unit={formData.resultUnit}
                    icon={TrendingDown}
                    iconColor="text-lime-600"
                    bgColor="bg-lime-100"
                    highlight
                  />
                  <ResultRow
                    label="Extreme Weight Loss"
                    subtitle="-1000 cal/day"
                    value={results.extremeLoss}
                    unit={formData.resultUnit}
                    icon={TrendingDown}
                    iconColor="text-coral-500"
                    bgColor="bg-coral-100"
                  />
                  <ResultRow
                    label="Mild Weight Gain"
                    subtitle="+250 cal/day"
                    value={results.mildGain}
                    unit={formData.resultUnit}
                    icon={TrendingUp}
                    iconColor="text-sunshine-500"
                    bgColor="bg-sunshine-100"
                  />
                </div>

                {/* Zigzag Section */}
                <div className="border-2 border-charcoal-700 rounded-2xl mb-6 overflow-hidden">
                  <button
                    onClick={() => setShowZigzag(!showZigzag)}
                    className="w-full flex items-center justify-between p-5 text-left hover:bg-charcoal-800 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-sunshine-400/20 rounded-full flex items-center justify-center">
                        <Activity className="w-5 h-5 text-sunshine-400" />
                      </div>
                      <div>
                        <span className="font-semibold text-white block">Zigzag Calorie Cycling</span>
                        <span className="text-sm text-charcoal-400">Alternate higher and lower calorie days</span>
                      </div>
                    </div>
                    <ChevronRight className={cn("w-5 h-5 text-charcoal-500 transition-transform duration-200", showZigzag && "rotate-90")} />
                  </button>
                  {showZigzag && (
                    <div className="px-5 pb-5">
                      <ZigzagTable schedule={buildZigzag(results.nhsLoss, results.tdee, new Set([0, 3, 6]))} unit={formData.resultUnit} />
                    </div>
                  )}
                </div>

                <button
                  onClick={reset}
                  className="w-full py-4 px-6 rounded-2xl border-2 border-charcoal-700 text-charcoal-300 font-semibold hover:border-charcoal-600 hover:bg-charcoal-800 transition-all duration-200 flex items-center justify-center gap-2 min-h-[56px]"
                >
                  <RotateCcw className="w-5 h-5" />
                  Calculate Again
                </button>

                {/* Affiliate Products — shown after results */}
                <AfterCalculatorProducts />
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
      "flex items-center gap-4 p-4 rounded-2xl transition-all",
      highlight ? "bg-lime-100 border-2 border-lime-300 shadow-sm" : bgColor
    )}>
      <div className={cn("w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0", highlight ? "bg-lime-200" : "bg-white/80")}>
        <Icon className={cn("w-5 h-5", highlight ? "text-lime-700" : iconColor)} />
      </div>
      <div className="flex-1 min-w-0">
        <p className={cn("font-semibold", highlight ? "text-lime-800" : "text-charcoal-800")}>{label}</p>
        <p className={cn("text-sm", highlight ? "text-lime-600" : "text-charcoal-500")}>{subtitle}</p>
      </div>
      <div className="text-right">
        <span className={cn("text-xl font-bold", highlight ? "text-lime-700" : "text-charcoal-900")}>
          {formatNumber(displayValue)}
        </span>
        <span className={cn("text-sm ml-1", highlight ? "text-lime-600" : "text-charcoal-500")}>{unit}</span>
        {highlight && <p className="text-xs text-lime-700 font-medium">NHS Recommended</p>}
      </div>
    </div>
  )
}

function ZigzagTable({ schedule, unit }: { schedule: number[]; unit: 'kcal' | 'kJ' }) {
  return (
    <div className="bg-charcoal-800 rounded-2xl overflow-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-charcoal-700/50">
            <th className="text-left py-3 px-4 font-semibold text-charcoal-300">Day</th>
            <th className="text-right py-3 px-4 font-semibold text-charcoal-300">Calories</th>
          </tr>
        </thead>
        <tbody>
          {schedule.map((cal, index) => (
            <tr key={index} className="border-t border-charcoal-700">
              <td className="py-3 px-4 text-charcoal-300 font-medium">{DAYS[index]}</td>
              <td className="py-3 px-4 text-right font-bold text-white">
                {formatNumber(unit === 'kJ' ? kcalToKj(cal) : cal)}
                <span className="font-normal text-charcoal-400 ml-1">{unit}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
