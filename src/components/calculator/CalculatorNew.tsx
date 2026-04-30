'use client'

import { ChevronRight, ChevronLeft, RotateCcw, User, Ruler, Activity, Zap, TrendingDown, TrendingUp, Heart, Target, Award } from 'lucide-react'
import { useCalculator, UnitSystem } from '@/hooks/useCalculator'
import { cn, ACTIVITY_LEVELS, formatNumber, kcalToKj, buildZigzag, DAYS } from '@/lib/utils'
import { useState } from 'react'
import { WhatToDoNext } from './WhatToDoNext'
import { Stepper } from '../ui/Stepper'
import { FormInput, FormSelect, FormButtonGroup } from '../ui/FormComponents'
import { ResultCard, GoalCard } from '../ui/ResultCards'
import { CircularChart } from '../ui/CircularChart'
import { motion, AnimatePresence } from 'framer-motion'

function UnitTabs({ value, onChange }: { value: UnitSystem; onChange: (v: UnitSystem) => void }) {
  const tabs: { value: UnitSystem; label: string }[] = [
    { value: 'metric', label: 'Metric' },
    { value: 'uk', label: 'UK (St/Lbs)' },
    { value: 'imperial', label: 'US (Lbs/In)' },
  ]

  return (
    <div className="grid grid-cols-3 gap-3 mb-6">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          onClick={() => onChange(tab.value)}
          className={cn(
            "py-3 px-4 rounded-lg text-sm font-semibold transition-all duration-200",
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
    <div id="calculator" className="w-full">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card p-8 md:p-10"
        >
          {/* Progress bar */}
          <div className="h-2 bg-brand-light-surface rounded-full mb-10">
            <motion.div
              className="h-full bg-brand-wise-green rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${showResults ? 100 : (currentStep / 3) * 100}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          </div>

          {!showResults ? (
            <div>
              <Stepper steps={steps} currentStep={currentStep} completed={showResults} />

              <AnimatePresence mode="wait">
                {currentStep === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="text-center mb-10">
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-light-mint rounded-full mb-4">
                        <User className="w-8 h-8 text-brand-dark-green" />
                      </div>
                      <h2 className="text-3xl font-black text-brand-near-black mb-2">Basic Information</h2>
                      <p className="text-brand-warm-dark">Let's start with your details</p>
                    </div>

                    <div className="max-w-md mx-auto space-y-6">
                      <FormButtonGroup
                        label="Gender"
                        value={formData.gender}
                        onChange={(value) => updateFormData({ gender: value as 'male' | 'female' })}
                        options={[
                          { value: 'male', label: 'Male', icon: <span>👨</span> },
                          { value: 'female', label: 'Female', icon: <span>👩</span> },
                        ]}
                      />

                      <FormInput
                        label="Age"
                        value={formData.age}
                        onChange={(value) => updateFormData({ age: value })}
                        placeholder="30"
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
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="text-center mb-10">
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-light-mint rounded-full mb-4">
                        <Ruler className="w-8 h-8 text-brand-dark-green" />
                      </div>
                      <h2 className="text-3xl font-black text-brand-near-black mb-2">Body Measurements</h2>
                      <p className="text-brand-warm-dark">Enter your height and weight</p>
                    </div>

                    <div className="max-w-md mx-auto space-y-6">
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
                          <div className="grid grid-cols-2 gap-4">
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
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="text-center mb-10">
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-light-mint rounded-full mb-4">
                        <Activity className="w-8 h-8 text-brand-dark-green" />
                      </div>
                      <h2 className="text-3xl font-black text-brand-near-black mb-2">Activity & Preferences</h2>
                      <p className="text-brand-warm-dark">Tell us about your lifestyle</p>
                    </div>

                    <div className="max-w-md mx-auto space-y-6">
                      <FormSelect
                        label="Activity Level"
                        value={formData.activityLevel}
                        onChange={(value) => updateFormData({ activityLevel: parseFloat(value) })}
                        options={ACTIVITY_LEVELS.map(level => ({
                          value: level.value,
                          label: level.label,
                          description: level.description
                        }))}
                      />

                      <FormSelect
                        label="BMR Formula"
                        value={formData.formula}
                        onChange={(value) => updateFormData({ formula: value as 'mifflin' | 'harris' | 'katch' })}
                        options={[
                          { value: 'mifflin', label: 'Mifflin-St Jeor', description: 'Recommended' },
                          { value: 'harris', label: 'Revised Harris-Benedict' },
                          { value: 'katch', label: 'Katch-McArdle', description: 'Requires body fat %' },
                        ]}
                      />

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

                      <FormSelect
                        label="Results Unit"
                        value={formData.resultUnit}
                        onChange={(value) => updateFormData({ resultUnit: value as 'kcal' | 'kJ' })}
                        options={[
                          { value: 'kcal', label: 'Calories (kcal)' },
                          { value: 'kJ', label: 'Kilojoules (kJ)' },
                        ]}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Navigation Buttons */}
              <div className="flex gap-4 mt-10 max-w-md mx-auto">
                {currentStep > 1 && (
                  <button
                    onClick={prevStep}
                    className="btn-secondary flex items-center gap-2"
                  >
                    <ChevronLeft className="w-5 h-5" />
                    Back
                  </button>
                )}
                <button
                  onClick={nextStep}
                  className="btn-primary flex-1 flex items-center justify-center gap-2"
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
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {results && (
                <>
                  {/* Main TDEE Result */}
                  <div className="bg-brand-wise-green rounded-card p-8 text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-dark-green/20 rounded-full mb-4">
                      <Zap className="w-8 h-8 text-brand-dark-green" />
                    </div>
                    <p className="text-sm font-semibold text-brand-dark-green mb-2 uppercase tracking-wide">
                      Your Daily Calorie Needs
                    </p>
                    <div className="text-6xl font-black text-brand-dark-green mb-2">
                      {formatNumber(formData.resultUnit === 'kJ' ? kcalToKj(results.tdee) : results.tdee)}
                    </div>
                    <p className="text-xl font-semibold text-brand-dark-green mb-4">
                      {formData.resultUnit === 'kJ' ? 'kJ' : 'kcal'}/day
                    </p>
                    <p className="text-brand-dark-green/80">Total Daily Energy Expenditure (TDEE)</p>
                  </div>

                  {/* Circular Charts */}
                  <div className="grid grid-cols-2 gap-6 mb-8">
                    <CircularChart
                      percentage={(results.bmr / results.tdee) * 100}
                      label="BMR (Resting)"
                      value={`${formatNumber(formData.resultUnit === 'kJ' ? kcalToKj(results.bmr) : results.bmr)} ${formData.resultUnit}`}
                      color="#9fe870"
                      size={140}
                    />
                    <CircularChart
                      percentage={((results.tdee - results.bmr) / results.tdee) * 100}
                      label="Activity Burn"
                      value={`${formatNumber(formData.resultUnit === 'kJ' ? kcalToKj(results.tdee - results.bmr) : results.tdee - results.bmr)} ${formData.resultUnit}`}
                      color="#3e9f8d"
                      size={140}
                    />
                  </div>

                  {/* Goal Cards */}
                  <h3 className="text-xl font-bold text-brand-near-black mb-4 flex items-center gap-2">
                    <Target className="w-6 h-6 text-brand-wise-green" />
                    Your Calorie Goals
                  </h3>

                  <div className="space-y-3 mb-8">
                    <GoalCard
                      title="Mild Weight Loss"
                      subtitle="250 kcal deficit"
                      value={`${formatNumber(formData.resultUnit === 'kJ' ? kcalToKj(results.mildLoss) : results.mildLoss)} ${formData.resultUnit}`}
                      icon={TrendingDown}
                      iconColor="text-blue-500"
                      bgColor="bg-blue-50"
                      delay={0}
                    />
                    <GoalCard
                      title="NHS Recommended"
                      subtitle="600 kcal deficit"
                      value={`${formatNumber(formData.resultUnit === 'kJ' ? kcalToKj(results.nhsLoss) : results.nhsLoss)} ${formData.resultUnit}`}
                      icon={Award}
                      iconColor="text-brand-dark-green"
                      bgColor="bg-brand-light-mint"
                      highlighted={true}
                      delay={0.1}
                    />
                    <GoalCard
                      title="Extreme Weight Loss"
                      subtitle="1000 kcal deficit"
                      value={`${formatNumber(formData.resultUnit === 'kJ' ? kcalToKj(results.extremeLoss) : results.extremeLoss)} ${formData.resultUnit}`}
                      icon={TrendingDown}
                      iconColor="text-red-500"
                      bgColor="bg-red-50"
                      delay={0.2}
                    />
                    <GoalCard
                      title="Mild Weight Gain"
                      subtitle="250 kcal surplus"
                      value={`${formatNumber(formData.resultUnit === 'kJ' ? kcalToKj(results.mildGain) : results.mildGain)} ${formData.resultUnit}`}
                      icon={TrendingUp}
                      iconColor="text-purple-500"
                      bgColor="bg-purple-50"
                      delay={0.3}
                    />
                  </div>

                  {/* Zigzag Section */}
                  <div className="card border-2 border-brand-warm-light mb-6 overflow-hidden">
                    <button
                      onClick={() => setShowZigzag(!showZigzag)}
                      className="w-full flex items-center justify-between p-5 text-left hover:bg-brand-light-surface transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                          <Activity className="w-5 h-5 text-amber-600" />
                        </div>
                        <div>
                          <span className="font-bold text-brand-near-black block">Zigzag Calorie Cycling</span>
                          <span className="text-sm text-brand-warm-dark">Alternate higher and lower calorie days</span>
                        </div>
                      </div>
                      <ChevronRight
                        className={cn(
                          'w-5 h-5 text-brand-gray transition-transform duration-200',
                          showZigzag && 'rotate-90'
                        )}
                      />
                    </button>
                    {showZigzag && (
                      <div className="px-5 pb-5">
                        <ZigzagTable
                          schedule={buildZigzag(results.nhsLoss, results.tdee, new Set([0, 3, 6]))}
                          unit={formData.resultUnit}
                        />
                      </div>
                    )}
                  </div>

                  <button onClick={reset} className="btn-secondary w-full flex items-center justify-center gap-2">
                    <RotateCcw className="w-5 h-5" />
                    Calculate Again
                  </button>

                  {/* What to Do Next Section */}
                  <WhatToDoNext />
                </>
              )}
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  )
}

function ZigzagTable({ schedule, unit }: { schedule: number[]; unit: 'kcal' | 'kJ' }) {
  return (
    <div className="card bg-brand-light-surface overflow-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-brand-warm-light/30">
            <th className="text-left py-3 px-4 font-bold text-brand-near-black">Day</th>
            <th className="text-right py-3 px-4 font-bold text-brand-near-black">Calories</th>
          </tr>
        </thead>
        <tbody>
          {schedule.map((cal, index) => (
            <tr key={index} className="border-t border-brand-warm-light">
              <td className="py-3 px-4 text-brand-warm-dark font-semibold">{DAYS[index]}</td>
              <td className="py-3 px-4 text-right font-black text-brand-near-black">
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
