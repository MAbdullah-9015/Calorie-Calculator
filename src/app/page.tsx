import { Metadata } from 'next'
import { Calculator } from '@/components/calculator/Calculator'
import { HeroSection } from '@/components/home/HeroSection'
import { FeaturesSection } from '@/components/home/FeaturesSection'
import { HowItWorksSection } from '@/components/home/HowItWorksSection'
import { FoodCaloriesSection } from '@/components/home/FoodCaloriesSection'
import { ExerciseCaloriesSection } from '@/components/home/ExerciseCaloriesSection'
import { FAQSection } from '@/components/home/FAQSection'
import { FormulasSection } from '@/components/home/FormulasSection'
import { NHSTipsSection } from '@/components/home/NHSTipsSection'
import { TestimonialsSection } from '@/components/home/TestimonialsSection'
import { CTASection } from '@/components/home/CTASection'
import { StructuredData } from '@/components/seo/StructuredData'

export const metadata: Metadata = {
  title: 'Calorie Calculator UK — Free NHS Aligned BMR & TDEE Tool 2026',
  description: 'Free UK calorie calculator using NHS guidelines. Calculate your daily calorie needs, BMR, TDEE for weight loss. Supports Stones/Pounds, Metric. Trusted by thousands.',
  alternates: {
    canonical: 'https://www.caloriecalculator.uk',
  },
}

export default function HomePage() {
  return (
    <>
      <StructuredData />
      
      <HeroSection />

      {/* Calculator */}
      <section className="py-14 md:py-20 bg-brand-light-surface">
        <div className="container-custom">
          <Calculator />
        </div>
      </section>

      <FeaturesSection />
      <HowItWorksSection />
      <FoodCaloriesSection />
      
      <ExerciseCaloriesSection />
      <TestimonialsSection />
      <FAQSection />
      <FormulasSection />
      <NHSTipsSection />
      <CTASection />
    </>
  )
}
