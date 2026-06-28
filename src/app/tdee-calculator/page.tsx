import type { Metadata } from 'next'
import { TDEECalculatorClient } from './TDEECalculatorClient'
import { TDEEStructuredData } from './TDEEStructuredData'
import Link from 'next/link'
import { Activity, Calculator, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'TDEE Calculator UK — Total Daily Energy Expenditure Tool 2026',
  description: 'Calculate your Total Daily Energy Expenditure (TDEE) with our free UK calculator. Get accurate calorie targets for weight loss, maintenance, and muscle gain based on your activity level.',
  keywords: [
    'TDEE calculator UK',
    'TDEE calculator',
    'total daily energy expenditure',
    'maintenance calories calculator',
    'activity level calculator UK',
    'how many calories do I burn',
    'TDEE vs BMR',
  ],
  alternates: {
    canonical: 'https://www.caloriecalculator.uk/tdee-calculator',
  },
  openGraph: {
    title: 'TDEE Calculator UK — Total Daily Energy Expenditure Tool',
    description: 'Calculate your Total Daily Energy Expenditure (TDEE) with our free UK calculator.',
    url: 'https://www.caloriecalculator.uk/tdee-calculator',
    type: 'website',
  },
}

export default function TDEECalculatorPage() {
  return (
    <>
      <TDEEStructuredData />

      {/* Hero Section */}
      <section className="py-10 md:py-16 bg-cursor-canvas border-b border-cursor-hairline">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <span className="badge-primary mb-4 inline-flex">
              Activity-based calculation
            </span>

            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-normal leading-tight text-cursor-ink mb-4 tracking-display-mega">
              TDEE Calculator UK
            </h1>

            <p className="text-base md:text-lg text-cursor-body mb-6 max-w-2xl mx-auto leading-relaxed">
              Calculate your Total Daily Energy Expenditure for accurate calorie targets
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-8 md:py-12 bg-cursor-canvas-soft">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <p className="text-base text-cursor-body leading-relaxed mb-4">
              Your <strong className="text-cursor-ink">Total Daily Energy Expenditure (TDEE)</strong> is the total number of calories you burn each day, including everything from basic bodily functions to walking, exercising, and even digesting food. Unlike your BMR (Basal Metabolic Rate), which only accounts for calories burned at complete rest, TDEE gives you the full picture of your daily energy needs.
            </p>
            <p className="text-base text-cursor-body leading-relaxed mb-4">
              TDEE is calculated by multiplying your <Link href="/bmr-calculator" className="text-cursor-primary font-medium hover:underline">BMR</Link> by an activity multiplier that reflects your lifestyle—from sedentary desk work to highly active training schedules. This number is crucial because it tells you exactly how many calories you need to maintain your current weight. Eat more than your TDEE, and you&apos;ll gain weight; eat less, and you&apos;ll lose weight.
            </p>
            <p className="text-base text-cursor-body leading-relaxed">
              Our free UK TDEE calculator uses the scientifically validated Mifflin-St Jeor equation combined with standard activity multipliers to give you accurate daily calorie targets. Whether you&apos;re aiming for weight loss, maintenance, or muscle gain, knowing your TDEE is the foundation of any successful nutrition plan. For a complete breakdown including zigzag calorie cycling and NHS-aligned weight loss targets, visit our <Link href="/" className="text-cursor-primary font-medium hover:underline">full calorie calculator</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section className="py-8 md:py-12 bg-cursor-canvas">
        <div className="container-custom">
          <TDEECalculatorClient />
        </div>
      </section>

      {/* Activity Multipliers Explanation */}
      <section className="py-8 md:py-12 bg-cursor-canvas-soft">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-normal text-cursor-ink mb-6 text-center tracking-display-lg">
              Understanding Activity Multipliers
            </h2>

            <div className="space-y-3">
              <div className="card p-5">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-14 h-14 rounded-lg bg-cursor-surface-strong flex items-center justify-center">
                    <span className="text-lg font-bold text-cursor-ink">1.2</span>
                  </div>
                  <div>
                    <h3 className="text-base font-medium text-cursor-ink mb-1">
                      Sedentary (Little or No Exercise)
                    </h3>
                    <p className="text-sm text-cursor-body">
                      Desk job with minimal physical activity. You spend most of your day sitting and don&apos;t exercise regularly. This is the baseline multiplier for those with very low daily movement.
                    </p>
                  </div>
                </div>
              </div>

              <div className="card p-5">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-14 h-14 rounded-lg bg-cursor-surface-strong flex items-center justify-center">
                    <span className="text-lg font-bold text-cursor-ink">1.375</span>
                  </div>
                  <div>
                    <h3 className="text-base font-medium text-cursor-ink mb-1">
                      Lightly Active (Light Exercise 1-3 Days/Week)
                    </h3>
                    <p className="text-sm text-cursor-body">
                      You exercise or engage in light physical activity 1-3 days per week. This includes activities like walking, light yoga, or recreational sports on weekends.
                    </p>
                  </div>
                </div>
              </div>

              <div className="card p-5">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-14 h-14 rounded-lg bg-cursor-surface-strong flex items-center justify-center">
                    <span className="text-lg font-bold text-cursor-ink">1.55</span>
                  </div>
                  <div>
                    <h3 className="text-base font-medium text-cursor-ink mb-1">
                      Moderately Active (Moderate Exercise 3-5 Days/Week)
                    </h3>
                    <p className="text-sm text-cursor-body">
                      You exercise at moderate intensity 3-5 days per week. This includes activities like jogging, cycling, swimming, or gym workouts. Most people with regular exercise routines fall into this category.
                    </p>
                  </div>
                </div>
              </div>

              <div className="card p-5">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-14 h-14 rounded-lg bg-cursor-surface-strong flex items-center justify-center">
                    <span className="text-lg font-bold text-cursor-ink">1.725</span>
                  </div>
                  <div>
                    <h3 className="text-base font-medium text-cursor-ink mb-1">
                      Very Active (Hard Exercise 6-7 Days/Week)
                    </h3>
                    <p className="text-sm text-cursor-body">
                      You engage in intense exercise nearly every day. This includes serious athletes, those training for competitions, or individuals with physically demanding jobs combined with regular workouts.
                    </p>
                  </div>
                </div>
              </div>

              <div className="card p-5">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-14 h-14 rounded-lg bg-cursor-surface-strong flex items-center justify-center">
                    <span className="text-lg font-bold text-cursor-ink">1.9</span>
                  </div>
                  <div>
                    <h3 className="text-base font-medium text-cursor-ink mb-1">
                      Extra Active (Very Hard Exercise & Physical Job)
                    </h3>
                    <p className="text-sm text-cursor-body">
                      You have a physically demanding job (construction, farming, manual labour) and also train intensely most days. This is the highest activity level and applies to very few people.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-cursor-surface-card rounded-lg border border-cursor-hairline">
              <p className="text-sm text-cursor-body leading-relaxed">
                <strong className="text-cursor-ink">Tip:</strong> When in doubt, choose a lower activity level. Most people overestimate their activity, which leads to eating more calories than needed. You can always adjust based on your results after a few weeks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-8 md:py-12 bg-cursor-canvas">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-normal text-cursor-ink mb-6 text-center tracking-display-lg">
              Frequently Asked Questions
            </h2>

            <div className="space-y-3">
              <div className="card p-5">
                <h3 className="text-base font-medium text-cursor-ink mb-2">
                  What is a good TDEE for my age and weight?
                </h3>
                <p className="text-sm text-cursor-body leading-relaxed">
                  There&apos;s no universal &quot;good&quot; TDEE—it varies widely based on your age, gender, weight, height, and activity level. A sedentary woman might have a TDEE of 1,600-1,800 kcal, while an active man could be 2,500-3,000 kcal or higher. What matters is using your personal TDEE to set appropriate calorie targets for your goals, whether that&apos;s weight loss, maintenance, or muscle gain.
                </p>
              </div>

              <div className="card p-5">
                <h3 className="text-base font-medium text-cursor-ink mb-2">
                  How accurate is a TDEE calculator?
                </h3>
                <p className="text-sm text-cursor-body leading-relaxed">
                  TDEE calculators provide estimates based on population averages and are typically accurate within 10-15% for most people. Individual factors like genetics, muscle mass, hormones, and metabolic adaptations can affect your actual TDEE. Use the calculator as a starting point, then adjust based on real-world results over 2-4 weeks.
                </p>
              </div>

              <div className="card p-5">
                <h3 className="text-base font-medium text-cursor-ink mb-2">
                  How do I increase my TDEE?
                </h3>
                <p className="text-sm text-cursor-body leading-relaxed">
                  The most effective way to increase your TDEE is to build muscle mass through strength training, as muscle tissue burns more calories at rest than fat. You can also increase daily movement (walking, taking stairs, standing more), add cardio exercise, or increase workout intensity and frequency.
                </p>
              </div>

              <div className="card p-5">
                <h3 className="text-base font-medium text-cursor-ink mb-2">
                  Should I eat my TDEE to maintain weight?
                </h3>
                <p className="text-sm text-cursor-body leading-relaxed">
                  Yes, eating at your TDEE should maintain your current weight over time. However, weight can fluctuate daily due to water retention, food volume, and hormones. Track your average weight over 2-4 weeks—if it&apos;s stable, you&apos;re at maintenance. If you&apos;re slowly gaining or losing, adjust your intake by 100-200 calories and monitor again.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-10 md:py-14 bg-cursor-canvas-soft">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <Activity className="w-12 h-12 mx-auto mb-4 text-cursor-primary" />
            <h2 className="text-2xl md:text-3xl font-normal text-cursor-ink mb-3 tracking-display-lg">
              Want More Detailed Results?
            </h2>
            <p className="text-base text-cursor-body mb-6 max-w-2xl mx-auto">
              Get your complete calorie breakdown including BMR, TDEE, zigzag calorie cycling, and NHS-aligned weight loss targets—all in one comprehensive calculator.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/" className="btn-primary inline-flex items-center gap-2">
                Full Calorie Calculator
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/bmr-calculator" className="btn-secondary inline-flex items-center gap-2">
                <Calculator className="w-5 h-5" />
                BMR Calculator
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
