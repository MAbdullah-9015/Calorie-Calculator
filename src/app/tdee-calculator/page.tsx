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
      <section className="py-16 md:py-24 bg-brand-canvas">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <p className="inline-flex items-center rounded-pill bg-brand-light-mint px-4 py-1 text-sm text-brand-dark-green mb-6">
              Activity-based calculation
            </p>

            <h1 className="font-display text-5xl md:text-7xl font-black leading-[0.85] text-brand-near-black mb-6 tracking-tight">
              TDEE Calculator UK
            </h1>

            <p className="text-lg text-brand-warm-dark mb-8 max-w-2xl mx-auto">
              Calculate your Total Daily Energy Expenditure for accurate calorie targets
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-12 md:py-16 bg-brand-light-surface">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <p className="text-lg text-brand-warm-dark leading-relaxed mb-4">
              Your <strong className="text-brand-near-black">Total Daily Energy Expenditure (TDEE)</strong> is the total number of calories you burn each day, including everything from basic bodily functions to walking, exercising, and even digesting food. Unlike your BMR (Basal Metabolic Rate), which only accounts for calories burned at complete rest, TDEE gives you the full picture of your daily energy needs.
            </p>
            <p className="text-lg text-brand-warm-dark leading-relaxed mb-4">
              TDEE is calculated by multiplying your <Link href="/bmr-calculator" className="text-brand-dark-green font-semibold hover:underline">BMR</Link> by an activity multiplier that reflects your lifestyle—from sedentary desk work to highly active training schedules. This number is crucial because it tells you exactly how many calories you need to maintain your current weight. Eat more than your TDEE, and you'll gain weight; eat less, and you'll lose weight.
            </p>
            <p className="text-lg text-brand-warm-dark leading-relaxed">
              Our free UK TDEE calculator uses the scientifically validated Mifflin-St Jeor equation combined with standard activity multipliers to give you accurate daily calorie targets. Whether you're aiming for weight loss, maintenance, or muscle gain, knowing your TDEE is the foundation of any successful nutrition plan. For a complete breakdown including zigzag calorie cycling and NHS-aligned weight loss targets, visit our <Link href="/" className="text-brand-dark-green font-semibold hover:underline">full calorie calculator</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section className="py-12 md:py-16 bg-brand-canvas">
        <div className="container-custom">
          <TDEECalculatorClient />
        </div>
      </section>

      {/* Activity Multipliers Explanation */}
      <section className="py-12 md:py-16 bg-brand-light-surface">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-4xl md:text-5xl font-black leading-[0.85] text-brand-near-black mb-8 text-center">
              Understanding Activity Multipliers
            </h2>
            
            <div className="space-y-4">
              <div className="card p-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-16 h-16 rounded-pill bg-brand-light-mint flex items-center justify-center">
                    <span className="text-xl font-black text-brand-dark-green">1.2</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-brand-near-black mb-2">
                      Sedentary (Little or No Exercise)
                    </h3>
                    <p className="text-brand-warm-dark">
                      Desk job with minimal physical activity. You spend most of your day sitting and don't exercise regularly. This is the baseline multiplier for those with very low daily movement.
                    </p>
                  </div>
                </div>
              </div>

              <div className="card p-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-16 h-16 rounded-pill bg-brand-light-mint flex items-center justify-center">
                    <span className="text-xl font-black text-brand-dark-green">1.375</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-brand-near-black mb-2">
                      Lightly Active (Light Exercise 1-3 Days/Week)
                    </h3>
                    <p className="text-brand-warm-dark">
                      You exercise or engage in light physical activity 1-3 days per week. This includes activities like walking, light yoga, or recreational sports on weekends.
                    </p>
                  </div>
                </div>
              </div>

              <div className="card p-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-16 h-16 rounded-pill bg-brand-light-mint flex items-center justify-center">
                    <span className="text-xl font-black text-brand-dark-green">1.55</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-brand-near-black mb-2">
                      Moderately Active (Moderate Exercise 3-5 Days/Week)
                    </h3>
                    <p className="text-brand-warm-dark">
                      You exercise at moderate intensity 3-5 days per week. This includes activities like jogging, cycling, swimming, or gym workouts. Most people with regular exercise routines fall into this category.
                    </p>
                  </div>
                </div>
              </div>

              <div className="card p-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-16 h-16 rounded-pill bg-brand-light-mint flex items-center justify-center">
                    <span className="text-xl font-black text-brand-dark-green">1.725</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-brand-near-black mb-2">
                      Very Active (Hard Exercise 6-7 Days/Week)
                    </h3>
                    <p className="text-brand-warm-dark">
                      You engage in intense exercise nearly every day. This includes serious athletes, those training for competitions, or individuals with physically demanding jobs combined with regular workouts.
                    </p>
                  </div>
                </div>
              </div>

              <div className="card p-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-16 h-16 rounded-pill bg-brand-light-mint flex items-center justify-center">
                    <span className="text-xl font-black text-brand-dark-green">1.9</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-brand-near-black mb-2">
                      Extra Active (Very Hard Exercise & Physical Job)
                    </h3>
                    <p className="text-brand-warm-dark">
                      You have a physically demanding job (construction, farming, manual labour) and also train intensely most days. This is the highest activity level and applies to very few people.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 p-6 bg-brand-light-mint rounded-card border border-brand-dark-green/20">
              <p className="text-brand-dark-green leading-relaxed">
                <strong>Tip:</strong> When in doubt, choose a lower activity level. Most people overestimate their activity, which leads to eating more calories than needed. You can always adjust based on your results after a few weeks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 md:py-16 bg-brand-canvas">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-4xl md:text-5xl font-black leading-[0.85] text-brand-near-black mb-8 text-center">
              FAQs
            </h2>

            <div className="space-y-6">
              <div className="card p-6">
                <h3 className="text-xl font-bold text-brand-near-black mb-3">
                  What is a good TDEE for my age and weight?
                </h3>
                <p className="text-brand-warm-dark">
                  There's no universal "good" TDEE—it varies widely based on your age, gender, weight, height, and activity level. A sedentary woman might have a TDEE of 1,600-1,800 kcal, while an active man could be 2,500-3,000 kcal or higher. What matters is using your personal TDEE to set appropriate calorie targets for your goals, whether that's weight loss, maintenance, or muscle gain.
                </p>
              </div>

              <div className="card p-6">
                <h3 className="text-xl font-bold text-brand-near-black mb-3">
                  How accurate is a TDEE calculator?
                </h3>
                <p className="text-brand-warm-dark">
                  TDEE calculators provide estimates based on population averages and are typically accurate within 10-15% for most people. Individual factors like genetics, muscle mass, hormones, and metabolic adaptations can affect your actual TDEE. Use the calculator as a starting point, then adjust based on real-world results over 2-4 weeks. If you're not losing/gaining weight as expected, adjust your intake by 100-200 calories and reassess.
                </p>
              </div>

              <div className="card p-6">
                <h3 className="text-xl font-bold text-brand-near-black mb-3">
                  How do I increase my TDEE?
                </h3>
                <p className="text-brand-warm-dark">
                  The most effective way to increase your TDEE is to build muscle mass through strength training, as muscle tissue burns more calories at rest than fat. You can also increase daily movement (walking, taking stairs, standing more), add cardio exercise, or increase workout intensity and frequency. Even small changes like a daily 30-minute walk can add 100-200 calories to your TDEE.
                </p>
              </div>

              <div className="card p-6">
                <h3 className="text-xl font-bold text-brand-near-black mb-3">
                  Should I eat my TDEE to maintain weight?
                </h3>
                <p className="text-brand-warm-dark">
                  Yes, eating at your TDEE should maintain your current weight over time. However, weight can fluctuate daily due to water retention, food volume, and hormones. Track your average weight over 2-4 weeks—if it's stable, you're at maintenance. If you're slowly gaining or losing, adjust your intake by 100-200 calories and monitor again.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-brand-light-surface">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <Activity className="w-16 h-16 mx-auto mb-6 text-brand-wise-green" />
            <h2 className="font-display text-4xl md:text-5xl font-black leading-[0.85] text-brand-near-black mb-6">
              Want More Detailed Results?
            </h2>
            <p className="text-lg text-brand-warm-dark mb-8 max-w-2xl mx-auto">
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
