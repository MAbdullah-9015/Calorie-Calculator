'use client'

import { ChevronRight, ChevronLeft, RotateCcw, User, Ruler, Activity, Zap, TrendingDown, TrendingUp, Scale, Heart, Check } from 'lucide-react'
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
    <div className="flex bg-gray-100 rounded-xl p-1.5 mb-6">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          onClick={() => onChange(tab.value)}
          className={cn(
            "flex-1 py-2.5 px-4 rounded-lg text-sm font-semibold transition-all duration-200",
            value === tab.value
              ? "bg-white text-emerald-700 shadow-md"
              : "text-gray-500 hover:text-gray-700"
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}

function FormField({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="mb-5">
      <label className="block text-sm font-semibold text-gray-700 mb-2">{label}</label>
      {children}
      {error && <p className="mt-2 text-sm text-red-500 flex items-center gap-1"><span className="inline-block w-1 h-1 bg-red-500 rounded-full"></span>{error}</p>}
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
                    ? "bg-emerald-500 border-emerald-500 text-white"
                    : isActive
                    ? "bg-emerald-50 border-emerald-500 text-emerald-600"
                    : "bg-gray-50 border-gray-200 text-gray-400"
                )}
              >
                {isCompleted ? <Check className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
              </div>
              <span
                className={cn(
                  "text-xs mt-2 font-medium transition-colors",
                  isActive || isCompleted ? "text-emerald-600" : "text-gray-400"
                )}
              >
                {step.label}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div
                className={cn(
                  "w-16 h-0.5 mx-2 mt-[-20px] transition-colors",
                  currentStep > step.num || showResults ? "bg-emerald-500" : "bg-gray-200"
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
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        {/* Progress bar */}
        <div className="h-1.5 bg-gray-100">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-500 ease-out"
            style={{ width: `${showResults ? 100 : (currentStep / 3) * 100}%` }}
          />
        </div>

        {!showResults ? (
          <div className="p-8">
            <StepIndicator currentStep={currentStep} showResults={showResults} />

            {currentStep === 1 && (
              <div className="animate-fadeIn">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-4">
                    <User className="w-8 h-8 text-emerald-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Basic Information</h2>
                  <p className="text-gray-500">Let us get to know you better</p>
                </div>

                <FormField label="Gender">
                  <div className="grid grid-cols-2 gap-4">
                    {(['male', 'female'] as const).map((gender) => (
                      <button
                        key={gender}
                        type="button"
                        onClick={() => updateFormData({ gender })}
                        className={cn(
                          "py-4 px-6 rounded-xl border-2 text-base font-semibold transition-all duration-200 capitalize",
                          formData.gender === gender
                            ? "border-emerald-500 bg-emerald-50 text-emerald-700 shadow-md"
                            : "border-gray-200 text-gray-600 hover:border-emerald-300 hover:bg-emerald-50/50"
                        )}
                      >
                        {gender === 'male' ? '👨 Male' : '👩 Female'}
                      </button>
                    ))}
                  </div>
                </FormField>

                <FormField label="Age" error={errors.age}>
                  <input
                    type="number"
                    className={cn(
                      "w-full px-4 py-3.5 rounded-xl border-2 text-base transition-all duration-200 focus:outline-none",
                      errors.age
                        ? "border-red-300 focus:border-red-500 bg-red-50"
                        : "border-gray-200 focus:border-emerald-500 focus:bg-emerald-50/30"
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
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-4">
                    <Ruler className="w-8 h-8 text-emerald-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Body Measurements</h2>
                  <p className="text-gray-500">Enter your height and weight</p>
                </div>

                <UnitTabs value={unitSystem} onChange={setUnitSystem} />

                {unitSystem === 'metric' && (
                  <>
                    <FormField label="Height (cm)" error={errors.height}>
                      <input
                        type="number"
                        className={cn(
                          "w-full px-4 py-3.5 rounded-xl border-2 text-base transition-all duration-200 focus:outline-none",
                          errors.height
                            ? "border-red-300 focus:border-red-500 bg-red-50"
                            : "border-gray-200 focus:border-emerald-500 focus:bg-emerald-50/30"
                        )}
                        value={formData.heightCm || ''}
                        onChange={(e) => updateFormData({ heightCm: parseFloat(e.target.value) || 0 })}
                        placeholder="e.g. 170"
                      />
                    </FormField>
                    <FormField label="Weight (kg)" error={errors.weight}>
                      <input
                        type="number"
                        className={cn(
                          "w-full px-4 py-3.5 rounded-xl border-2 text-base transition-all duration-200 focus:outline-none",
                          errors.weight
                            ? "border-red-300 focus:border-red-500 bg-red-50"
                            : "border-gray-200 focus:border-emerald-500 focus:bg-emerald-50/30"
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
                    <FormField label="Height (cm)" error={errors.height}>
                      <input
                        type="number"
                        className={cn(
                          "w-full px-4 py-3.5 rounded-xl border-2 text-base transition-all duration-200 focus:outline-none",
                          errors.height
                            ? "border-red-300 focus:border-red-500 bg-red-50"
                            : "border-gray-200 focus:border-emerald-500 focus:bg-emerald-50/30"
                        )}
                        value={formData.heightCm || ''}
                        onChange={(e) => updateFormData({ heightCm: parseFloat(e.target.value) || 0 })}
                        placeholder="e.g. 170"
                      />
                    </FormField>
                    <FormField label="Weight" error={errors.weight}>
                      <div className="grid grid-cols-2 gap-4">
                        <input
                          type="number"
                          className={cn(
                            "w-full px-4 py-3.5 rounded-xl border-2 text-base transition-all duration-200 focus:outline-none",
                            errors.weight
                              ? "border-red-300 focus:border-red-500 bg-red-50"
                              : "border-gray-200 focus:border-emerald-500 focus:bg-emerald-50/30"
                          )}
                          value={formData.weightSt || ''}
                          onChange={(e) => updateFormData({ weightSt: parseInt(e.target.value) || 0 })}
                          placeholder="Stones"
                        />
                        <input
                          type="number"
                          className={cn(
                            "w-full px-4 py-3.5 rounded-xl border-2 text-base transition-all duration-200 focus:outline-none",
                            errors.weight
                              ? "border-red-300 focus:border-red-500 bg-red-50"
                              : "border-gray-200 focus:border-emerald-500 focus:bg-emerald-50/30"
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
                    <FormField label="Height" error={errors.height}>
                      <div className="grid grid-cols-2 gap-4">
                        <input
                          type="number"
                          className={cn(
                            "w-full px-4 py-3.5 rounded-xl border-2 text-base transition-all duration-200 focus:outline-none",
                            errors.height
                              ? "border-red-300 focus:border-red-500 bg-red-50"
                              : "border-gray-200 focus:border-emerald-500 focus:bg-emerald-50/30"
                          )}
                          value={formData.heightFt || ''}
                          onChange={(e) => updateFormData({ heightFt: parseInt(e.target.value) || 0 })}
                          placeholder="Feet"
                        />
                        <input
                          type="number"
                          className={cn(
                            "w-full px-4 py-3.5 rounded-xl border-2 text-base transition-all duration-200 focus:outline-none",
                            errors.height
                              ? "border-red-300 focus:border-red-500 bg-red-50"
                              : "border-gray-200 focus:border-emerald-500 focus:bg-emerald-50/30"
                          )}
                          value={formData.heightIn || ''}
                          onChange={(e) => updateFormData({ heightIn: parseInt(e.target.value) || 0 })}
                          placeholder="Inches"
                        />
                      </div>
                    </FormField>
                    <FormField label="Weight (lbs)" error={errors.weight}>
                      <input
                        type="number"
                        className={cn(
                          "w-full px-4 py-3.5 rounded-xl border-2 text-base transition-all duration-200 focus:outline-none",
                          errors.weight
                            ? "border-red-300 focus:border-red-500 bg-red-50"
                            : "border-gray-200 focus:border-emerald-500 focus:bg-emerald-50/30"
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
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-4">
                    <Activity className="w-8 h-8 text-emerald-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Activity Level</h2>
                  <p className="text-gray-500">Tell us about your lifestyle</p>
                </div>

                <FormField label="Activity Level">
                  <select
                    className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 text-base transition-all duration-200 focus:outline-none focus:border-emerald-500 focus:bg-emerald-50/30 bg-white"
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
                    className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 text-base transition-all duration-200 focus:outline-none focus:border-emerald-500 focus:bg-emerald-50/30 bg-white"
                    value={formData.formula}
                    onChange={(e) => updateFormData({ formula: e.target.value as 'mifflin' | 'harris' | 'katch' })}
                  >
                    <option value="mifflin">Mifflin-St Jeor (recommended)</option>
                    <option value="harris">Revised Harris-Benedict</option>
                    <option value="katch">Katch-McArdle</option>
                  </select>
                </FormField>

                {formData.formula === 'katch' && (
                  <FormField label="Body Fat %" error={errors.bodyFat}>
                    <input
                      type="number"
                      className={cn(
                        "w-full px-4 py-3.5 rounded-xl border-2 text-base transition-all duration-200 focus:outline-none",
                        errors.bodyFat
                          ? "border-red-300 focus:border-red-500 bg-red-50"
                          : "border-gray-200 focus:border-emerald-500 focus:bg-emerald-50/30"
                      )}
                      value={formData.bodyFat || ''}
                      onChange={(e) => updateFormData({ bodyFat: parseFloat(e.target.value) || null })}
                      placeholder="e.g. 20"
                    />
                  </FormField>
                )}

                <FormField label="Results Unit">
                  <select
                    className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 text-base transition-all duration-200 focus:outline-none focus:border-emerald-500 focus:bg-emerald-50/30 bg-white"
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
                  className="px-6 py-3.5 rounded-xl border-2 border-gray-200 text-gray-600 font-semibold hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 flex items-center gap-2"
                >
                  <ChevronLeft className="w-5 h-5" />
                  Back
                </button>
              )}
              <button
                onClick={nextStep}
                className="flex-1 py-3.5 px-6 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/40 transition-all duration-200 flex items-center justify-center gap-2"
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
          <div className="p-8">
            {results && (
              <>
                {/* Main Result Card */}
                <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-8 text-center mb-8 shadow-lg">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
                    <Zap className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-emerald-100 text-sm font-medium mb-2">Your Daily Calorie Needs</p>
                  <div className="text-5xl font-bold text-white mb-2">
                    {formatNumber(formData.resultUnit === 'kJ' ? kcalToKj(results.tdee) : results.tdee)}
                    <span className="text-xl font-normal text-emerald-100 ml-2">
                      {formData.resultUnit === 'kJ' ? 'kJ' : 'kcal'}
                    </span>
                  </div>
                  <p className="text-emerald-100 text-sm">Total Daily Energy Expenditure (TDEE)</p>
                </div>

                {/* BMR Card */}
                <div className="bg-gray-50 rounded-xl p-5 mb-6 flex items-center gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Heart className="w-6 h-6 text-orange-500" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-500 font-medium">Basal Metabolic Rate (BMR)</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {formatNumber(formData.resultUnit === 'kJ' ? kcalToKj(results.bmr) : results.bmr)}
                      <span className="text-sm font-normal text-gray-500 ml-1">{formData.resultUnit}</span>
                    </p>
                  </div>
                </div>

                {/* Goals Section */}
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Scale className="w-5 h-5 text-emerald-500" />
                  Calorie Goals
                </h3>

                <div className="space-y-3 mb-6">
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
                    icon={TrendingDown}
                    iconColor="text-emerald-500"
                    bgColor="bg-emerald-50"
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
                <div className="border-2 border-gray-100 rounded-xl mb-6 overflow-hidden">
                  <button
                    onClick={() => setShowZigzag(!showZigzag)}
                    className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                        <Activity className="w-5 h-5 text-amber-600" />
                      </div>
                      <div>
                        <span className="font-semibold text-gray-900 block">Zigzag Calorie Cycling</span>
                        <span className="text-sm text-gray-500">Alternate higher and lower calorie days</span>
                      </div>
                    </div>
                    <ChevronRight className={cn("w-5 h-5 text-gray-400 transition-transform duration-200", showZigzag && "rotate-90")} />
                  </button>
                  {showZigzag && (
                    <div className="px-5 pb-5">
                      <ZigzagTable schedule={buildZigzag(results.nhsLoss, results.tdee, new Set([0, 3, 6]))} unit={formData.resultUnit} />
                    </div>
                  )}
                </div>

                <button
                  onClick={reset}
                  className="w-full py-3.5 px-6 rounded-xl border-2 border-gray-200 text-gray-700 font-semibold hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 flex items-center justify-center gap-2"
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
      "flex items-center gap-4 p-4 rounded-xl transition-all",
      highlight ? "bg-emerald-50 border-2 border-emerald-200 shadow-sm" : bgColor
    )}>
      <div className={cn("w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0", highlight ? "bg-emerald-100" : "bg-white/80")}>
        <Icon className={cn("w-5 h-5", highlight ? "text-emerald-600" : iconColor)} />
      </div>
      <div className="flex-1 min-w-0">
        <p className={cn("font-semibold", highlight ? "text-emerald-800" : "text-gray-800")}>{label}</p>
        <p className={cn("text-sm", highlight ? "text-emerald-600" : "text-gray-500")}>{subtitle}</p>
      </div>
      <div className="text-right">
        <span className={cn("text-xl font-bold", highlight ? "text-emerald-700" : "text-gray-900")}>
          {formatNumber(displayValue)}
        </span>
        <span className={cn("text-sm ml-1", highlight ? "text-emerald-600" : "text-gray-500")}>{unit}</span>
        {highlight && <p className="text-xs text-emerald-600 font-medium">Recommended</p>}
      </div>
    </div>
  )
}

function ZigzagTable({ schedule, unit }: { schedule: number[]; unit: 'kcal' | 'kJ' }) {
  return (
    <div className="bg-gray-50 rounded-xl overflow-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-100">
            <th className="text-left py-3 px-4 font-semibold text-gray-700">Day</th>
            <th className="text-right py-3 px-4 font-semibold text-gray-700">Calories</th>
          </tr>
        </thead>
        <tbody>
          {schedule.map((cal, index) => (
            <tr key={index} className="border-t border-gray-100">
              <td className="py-3 px-4 text-gray-700 font-medium">{DAYS[index]}</td>
              <td className="py-3 px-4 text-right font-bold text-gray-900">
                {formatNumber(unit === 'kJ' ? kcalToKj(cal) : cal)}
                <span className="font-normal text-gray-500 ml-1">{unit}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
