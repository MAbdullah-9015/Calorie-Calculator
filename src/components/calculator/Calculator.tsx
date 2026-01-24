'use client'

import { ChevronRight, ChevronLeft, RotateCcw } from 'lucide-react'
import { useCalculator, UnitSystem } from '@/hooks/useCalculator'
import { cn, ACTIVITY_LEVELS, formatNumber, kcalToKj, buildZigzag, DAYS } from '@/lib/utils'
import { useState } from 'react'

function UnitTabs({ value, onChange }: { value: UnitSystem; onChange: (v: UnitSystem) => void }) {
  const tabs: { value: UnitSystem; label: string }[] = [
    { value: 'metric', label: 'Metric' },
    { value: 'uk', label: 'Stones/Lbs' },
    { value: 'imperial', label: 'US Units' },
  ]

  return (
    <div className="flex bg-gray-100 rounded-lg p-1 mb-6">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          onClick={() => onChange(tab.value)}
          className={cn(
            "flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors",
            value === tab.value
              ? "bg-white text-gray-900 shadow-sm"
              : "text-gray-600 hover:text-gray-900"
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
    <div className="mb-4">
      <label className="label">{label}</label>
      {children}
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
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
    <div id="calculator" className="card max-w-lg mx-auto">
      <div className="h-1 bg-gray-100">
        <div
          className="h-full bg-gray-900 transition-all duration-300"
          style={{ width: `${showResults ? 100 : (currentStep / 3) * 100}%` }}
        />
      </div>

      {!showResults ? (
        <div className="p-6">
          <div className="flex items-center justify-center gap-2 mb-6 text-sm text-gray-500">
            <span className={cn(currentStep >= 1 && "text-gray-900 font-medium")}>Info</span>
            <ChevronRight className="w-4 h-4" />
            <span className={cn(currentStep >= 2 && "text-gray-900 font-medium")}>Body</span>
            <ChevronRight className="w-4 h-4" />
            <span className={cn(currentStep >= 3 && "text-gray-900 font-medium")}>Activity</span>
          </div>

          {currentStep === 1 && (
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-1">Basic Information</h2>
              <p className="text-sm text-gray-500 mb-6">Tell us about yourself</p>

              <FormField label="Gender">
                <div className="grid grid-cols-2 gap-3">
                  {(['male', 'female'] as const).map((gender) => (
                    <button
                      key={gender}
                      type="button"
                      onClick={() => updateFormData({ gender })}
                      className={cn(
                        "py-3 px-4 rounded-lg border text-sm font-medium transition-colors capitalize",
                        formData.gender === gender
                          ? "border-gray-900 bg-gray-900 text-white"
                          : "border-gray-300 text-gray-700 hover:border-gray-400"
                      )}
                    >
                      {gender}
                    </button>
                  ))}
                </div>
              </FormField>

              <FormField label="Age" error={errors.age}>
                <input
                  type="number"
                  className={cn("input", errors.age && "input-error")}
                  value={formData.age || ''}
                  onChange={(e) => updateFormData({ age: parseInt(e.target.value) || 0 })}
                  placeholder="Enter your age"
                />
              </FormField>
            </div>
          )}

          {currentStep === 2 && (
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-1">Body Measurements</h2>
              <p className="text-sm text-gray-500 mb-6">Enter your height and weight</p>

              <UnitTabs value={unitSystem} onChange={setUnitSystem} />

              {unitSystem === 'metric' && (
                <>
                  <FormField label="Height (cm)" error={errors.height}>
                    <input
                      type="number"
                      className={cn("input", errors.height && "input-error")}
                      value={formData.heightCm || ''}
                      onChange={(e) => updateFormData({ heightCm: parseFloat(e.target.value) || 0 })}
                      placeholder="e.g. 170"
                    />
                  </FormField>
                  <FormField label="Weight (kg)" error={errors.weight}>
                    <input
                      type="number"
                      className={cn("input", errors.weight && "input-error")}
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
                      className={cn("input", errors.height && "input-error")}
                      value={formData.heightCm || ''}
                      onChange={(e) => updateFormData({ heightCm: parseFloat(e.target.value) || 0 })}
                      placeholder="e.g. 170"
                    />
                  </FormField>
                  <FormField label="Weight" error={errors.weight}>
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="number"
                        className={cn("input", errors.weight && "input-error")}
                        value={formData.weightSt || ''}
                        onChange={(e) => updateFormData({ weightSt: parseInt(e.target.value) || 0 })}
                        placeholder="Stones"
                      />
                      <input
                        type="number"
                        className={cn("input", errors.weight && "input-error")}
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
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="number"
                        className={cn("input", errors.height && "input-error")}
                        value={formData.heightFt || ''}
                        onChange={(e) => updateFormData({ heightFt: parseInt(e.target.value) || 0 })}
                        placeholder="Feet"
                      />
                      <input
                        type="number"
                        className={cn("input", errors.height && "input-error")}
                        value={formData.heightIn || ''}
                        onChange={(e) => updateFormData({ heightIn: parseInt(e.target.value) || 0 })}
                        placeholder="Inches"
                      />
                    </div>
                  </FormField>
                  <FormField label="Weight (lbs)" error={errors.weight}>
                    <input
                      type="number"
                      className={cn("input", errors.weight && "input-error")}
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
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-1">Activity Level</h2>
              <p className="text-sm text-gray-500 mb-6">Select your typical activity</p>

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
                <FormField label="Body Fat %" error={errors.bodyFat}>
                  <input
                    type="number"
                    className={cn("input", errors.bodyFat && "input-error")}
                    value={formData.bodyFat || ''}
                    onChange={(e) => updateFormData({ bodyFat: parseFloat(e.target.value) || null })}
                    placeholder="e.g. 20"
                  />
                </FormField>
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
          )}

          <div className="flex gap-3 mt-6">
            {currentStep > 1 && (
              <button onClick={prevStep} className="btn-secondary px-4">
                <ChevronLeft className="w-4 h-4" />
              </button>
            )}
            <button onClick={nextStep} className="flex-1 btn-primary">
              {currentStep === 3 ? 'Calculate' : 'Continue'}
            </button>
          </div>
        </div>
      ) : (
        <div className="p-6">
          {results && (
            <>
              <div className="text-center mb-8">
                <p className="text-sm text-gray-500 mb-2">Your Daily Calorie Needs</p>
                <div className="text-4xl font-bold text-gray-900">
                  {formatNumber(formData.resultUnit === 'kJ' ? kcalToKj(results.tdee) : results.tdee)}
                  <span className="text-lg font-normal text-gray-500 ml-1">
                    {formData.resultUnit === 'kJ' ? 'kJ' : 'kcal'}
                  </span>
                </div>
                <p className="text-sm text-gray-500 mt-1">Total Daily Energy Expenditure</p>
              </div>

              <div className="space-y-3 mb-6">
                <ResultRow label="Basal Metabolic Rate" value={results.bmr} unit={formData.resultUnit} />
                <ResultRow label="Mild Weight Loss (-250)" value={results.mildLoss} unit={formData.resultUnit} />
                <ResultRow label="NHS Recommended (-600)" value={results.nhsLoss} unit={formData.resultUnit} highlight />
                <ResultRow label="Extreme Weight Loss (-1000)" value={results.extremeLoss} unit={formData.resultUnit} />
                <ResultRow label="Mild Weight Gain (+250)" value={results.mildGain} unit={formData.resultUnit} />
              </div>

              <div className="border border-gray-200 rounded-lg mb-6">
                <button
                  onClick={() => setShowZigzag(!showZigzag)}
                  className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-medium text-gray-900">Zigzag Calorie Cycling</span>
                  <ChevronRight className={cn("w-4 h-4 text-gray-400 transition-transform", showZigzag && "rotate-90")} />
                </button>
                {showZigzag && (
                  <div className="px-4 pb-4 space-y-4">
                    <p className="text-sm text-gray-500">Alternate higher and lower calorie days.</p>
                    <ZigzagTable schedule={buildZigzag(results.nhsLoss, results.tdee, new Set([0, 3, 6]))} unit={formData.resultUnit} />
                  </div>
                )}
              </div>

              <button onClick={reset} className="w-full btn-secondary">
                <RotateCcw className="w-4 h-4" />
                Start Over
              </button>
            </>
          )}
        </div>
      )}
    </div>
  )
}

function ResultRow({ label, value, unit, highlight }: { label: string; value: number; unit: 'kcal' | 'kJ'; highlight?: boolean }) {
  const displayValue = unit === 'kJ' ? kcalToKj(value) : value
  return (
    <div className={cn(
      "flex items-center justify-between py-3 px-4 rounded-lg",
      highlight ? "bg-green-50 border border-green-200" : "bg-gray-50"
    )}>
      <span className={cn("text-sm", highlight ? "text-green-800 font-medium" : "text-gray-600")}>{label}</span>
      <span className={cn("font-semibold", highlight ? "text-green-700" : "text-gray-900")}>
        {formatNumber(displayValue)} {unit}
      </span>
    </div>
  )
}

function ZigzagTable({ schedule, unit }: { schedule: number[]; unit: 'kcal' | 'kJ' }) {
  return (
    <div className="bg-gray-50 rounded-lg overflow-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-left py-2 px-3 font-medium text-gray-600">Day</th>
            <th className="text-right py-2 px-3 font-medium text-gray-600">Calories</th>
          </tr>
        </thead>
        <tbody>
          {schedule.map((cal, index) => (
            <tr key={index} className="border-b border-gray-100 last:border-0">
              <td className="py-2 px-3 text-gray-600">{DAYS[index]}</td>
              <td className="py-2 px-3 text-right font-medium text-gray-900">
                {formatNumber(unit === 'kJ' ? kcalToKj(cal) : cal)} {unit}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
