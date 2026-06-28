import { Metadata } from 'next'
import { HeroSectionNew } from '@/components/home/HeroSectionNew'
import { TrustStrip } from '@/components/home/TrustStrip'
import { HowItWorksCompact } from '@/components/home/HowItWorksCompact'
import { ResultsExplanation } from '@/components/home/ResultsExplanation'
import { CalorieGuideSection } from '@/components/home/CalorieGuideSection'
import { FoodCaloriesCompact } from '@/components/home/FoodCaloriesCompact'
import { ExerciseCaloriesCompact } from '@/components/home/ExerciseCaloriesCompact'
import { TestimonialsCompact } from '@/components/home/TestimonialsCompact'
import { FormulasAccordion } from '@/components/home/FormulasAccordion'
import { NHSTipsCompact } from '@/components/home/NHSTipsCompact'
import { FAQSectionCompact } from '@/components/home/FAQSectionCompact'
import { FinalCTA } from '@/components/home/FinalCTA'
import { StructuredData } from '@/components/seo/StructuredData'

export const metadata: Metadata = {
  title: 'Calorie Calculator UK — Free TDEE & BMR Calculator | NHS Aligned 2026',
  description: 'Free TDEE calculator UK with NHS-aligned calorie targets. Calculate your BMR, daily calories for weight loss, and calorie deficit. Supports stones and pounds. Used by 2,000+ UK users monthly.',
  alternates: {
    canonical: 'https://www.caloriecalculator.uk',
  },
}

export default function HomePage() {
  return (
    <>
      <StructuredData />
      
      {/* Hero with Calculator */}
      <HeroSectionNew />

      {/* Trust Strip */}
      <TrustStrip />

      {/* How It Works */}
      <HowItWorksCompact />

      {/* Results Explanation */}
      <ResultsExplanation />

      {/* Comprehensive Calorie Guide */}
      <CalorieGuideSection />

      {/* Food Calories */}
      <FoodCaloriesCompact />
      
      {/* Exercise Calories */}
      <ExerciseCaloriesCompact />

      {/* Testimonials */}
      <TestimonialsCompact />

      {/* BMR Formulas */}
      <FormulasAccordion />

      {/* NHS Tips */}
      <NHSTipsCompact />

      {/* FAQ */}
      <FAQSectionCompact />

      {/* Final CTA */}
      <FinalCTA />
    </>
  )
}
