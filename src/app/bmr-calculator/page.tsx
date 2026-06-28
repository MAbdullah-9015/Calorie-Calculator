import type { Metadata } from 'next'
import { BMRCalculatorClient } from './BMRCalculatorClient'
import { BMRStructuredData } from './BMRStructuredData'
import Link from 'next/link'
import { Calculator, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Free BMR Calculator UK — Basal Metabolic Rate Tool 2026',
  description: 'Calculate your Basal Metabolic Rate (BMR) with our free UK calculator. Discover how many calories your body burns at rest using the Mifflin-St Jeor formula. Supports Stones/Pounds.',
  keywords: [
    'BMR calculator UK',
    'basal metabolic rate calculator',
    'BMR calculator',
    'calculate BMR',
    'resting metabolic rate',
    'BMR formula',
    'Mifflin St Jeor calculator',
    'calories burned at rest UK',
  ],
  alternates: {
    canonical: 'https://www.caloriecalculator.uk/bmr-calculator',
  },
  openGraph: {
    title: 'Free BMR Calculator UK — Basal Metabolic Rate Tool',
    description: 'Calculate your Basal Metabolic Rate (BMR) with our free UK calculator using the Mifflin-St Jeor formula.',
    url: 'https://www.caloriecalculator.uk/bmr-calculator',
    type: 'website',
  },
}

export default function BMRCalculatorPage() {
  return (
    <>
      <BMRStructuredData />

      {/* Hero Section */}
      <section className="py-10 md:py-16 bg-cursor-canvas border-b border-cursor-hairline">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <span className="badge-primary mb-4 inline-flex">
              Scientifically validated formula
            </span>

            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-normal leading-tight text-cursor-ink mb-4 tracking-display-mega">
              BMR Calculator UK
            </h1>

            <p className="text-base md:text-lg text-cursor-body mb-6 max-w-2xl mx-auto leading-relaxed">
              Discover how many calories your body burns at rest using the Mifflin-St Jeor formula
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-8 md:py-12 bg-cursor-canvas-soft">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <p className="text-base text-cursor-body leading-relaxed mb-4">
              Your <strong className="text-cursor-ink">Basal Metabolic Rate (BMR)</strong> is the number of calories your body needs to maintain basic physiological functions whilst at complete rest—think breathing, circulation, cell production, and nutrient processing. It represents the minimum energy your body requires to stay alive, accounting for roughly 60–75% of your total daily calorie expenditure.
            </p>
            <p className="text-base text-cursor-body leading-relaxed mb-4">
              Understanding your BMR is the foundation of any effective weight management plan. Whether you&apos;re looking to lose weight, maintain your current physique, or build muscle, knowing your BMR helps you set realistic calorie targets. Our free UK BMR calculator uses the scientifically validated <strong className="text-cursor-ink">Mifflin-St Jeor equation</strong>, widely regarded as the most accurate formula for the general population.
            </p>
            <p className="text-base text-cursor-body leading-relaxed">
              Simply enter your age, gender, height, and weight below—using Stones and Pounds, Metric, or US units—and we&apos;ll calculate your BMR instantly. For a complete picture including your Total Daily Energy Expenditure (TDEE) and personalised calorie targets for weight loss or gain, visit our <Link href="/" className="text-cursor-primary font-medium hover:underline">full calorie calculator</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* BMR Calculator */}
      <section className="py-8 md:py-12 bg-cursor-canvas">
        <div className="container-custom">
          <BMRCalculatorClient />
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-8 md:py-12 bg-cursor-canvas-soft">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-normal text-cursor-ink mb-6 text-center tracking-display-lg">
              Frequently Asked Questions
            </h2>

            <div className="space-y-3">
              <div className="card p-5">
                <h3 className="text-base font-medium text-cursor-ink mb-2">
                  What is a good BMR for my age?
                </h3>
                <p className="text-sm text-cursor-body leading-relaxed">
                  There&apos;s no single &quot;good&quot; BMR—it varies based on your gender, age, height, and weight. Generally, men have higher BMRs than women due to greater muscle mass. A typical BMR ranges from 1,200–2,000 kcal/day for women and 1,500–2,400 kcal/day for men. What matters most is using your personal BMR to set appropriate calorie targets.
                </p>
              </div>

              <div className="card p-5">
                <h3 className="text-base font-medium text-cursor-ink mb-2">
                  Does BMR decrease with age?
                </h3>
                <p className="text-sm text-cursor-body leading-relaxed">
                  Yes, BMR naturally declines with age, typically by about 1–2% per decade after age 20. This happens because we tend to lose muscle mass and gain fat as we age. Maintaining an active lifestyle and strength training can help preserve muscle mass and keep your BMR higher for longer.
                </p>
              </div>

              <div className="card p-5">
                <h3 className="text-base font-medium text-cursor-ink mb-2">
                  What&apos;s the difference between BMR and TDEE?
                </h3>
                <p className="text-sm text-cursor-body leading-relaxed">
                  BMR is your resting calorie burn, whilst TDEE (Total Daily Energy Expenditure) includes all calories burned through daily activities, exercise, and digestion. TDEE = BMR × Activity Level. For weight management, you should base your calorie targets on TDEE, not BMR. Use our <Link href="/" className="text-cursor-primary font-medium hover:underline">full calculator</Link> to get your TDEE.
                </p>
              </div>

              <div className="card p-5">
                <h3 className="text-base font-medium text-cursor-ink mb-2">
                  Can I eat at my BMR to lose weight?
                </h3>
                <p className="text-sm text-cursor-body leading-relaxed">
                  Eating at your BMR would create a significant calorie deficit since you burn additional calories through daily activities. However, the NHS recommends a more moderate approach: eating 500–600 calories below your TDEE (not BMR) for sustainable weight loss of 0.5–1kg per week. Eating too little can slow your metabolism and make weight loss harder long-term.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-10 md:py-14 bg-cursor-canvas">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <Calculator className="w-12 h-12 mx-auto mb-4 text-cursor-primary" />
            <h2 className="text-2xl md:text-3xl font-normal text-cursor-ink mb-3 tracking-display-lg">
              Get Your Full Calorie Plan
            </h2>
            <p className="text-base text-cursor-body mb-6 max-w-2xl mx-auto">
              Now that you know your BMR, calculate your Total Daily Energy Expenditure (TDEE) and get personalised calorie targets for weight loss, maintenance, or muscle gain—all aligned with NHS guidelines.
            </p>
            <Link href="/" className="btn-primary inline-flex items-center gap-2">
              Use Full Calculator
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
