import type { Metadata } from 'next'
import { CalorieDeficitCalculatorClient } from './CalorieDeficitCalculatorClient'
import { CalorieDeficitStructuredData } from './CalorieDeficitStructuredData'
import Link from 'next/link'
import { Calculator, ArrowRight, Scale } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Calorie Deficit Calculator UK — NHS-Aligned Weight Loss Tool 2026',
  description: 'Calculate your calorie deficit for safe weight loss using NHS guidelines. Free UK calculator showing maintenance calories, daily intake targets, and estimated time to reach your goal.',
  keywords: [
    'calorie deficit calculator UK',
    'calorie deficit calculator',
    'weight loss calculator UK',
    'NHS calorie deficit',
    'how many calories to lose weight',
    'calorie deficit for weight loss',
    'safe calorie deficit UK',
  ],
  alternates: {
    canonical: 'https://www.caloriecalculator.uk/calorie-deficit-calculator',
  },
  openGraph: {
    title: 'Calorie Deficit Calculator UK — NHS-Aligned Weight Loss Tool',
    description: 'Calculate your calorie deficit for safe weight loss using NHS guidelines.',
    url: 'https://www.caloriecalculator.uk/calorie-deficit-calculator',
    type: 'website',
  },
}

export default function CalorieDeficitCalculatorPage() {
  return (
    <>
      <CalorieDeficitStructuredData />

      {/* Hero Section */}
      <section className="py-10 md:py-16 bg-cursor-canvas border-b border-cursor-hairline">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <span className="badge-primary mb-4 inline-flex">
              NHS-aligned guidelines
            </span>

            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-normal leading-tight text-cursor-ink mb-4 tracking-display-mega">
              Calorie Deficit Calculator UK
            </h1>

            <p className="text-base md:text-lg text-cursor-body mb-6 max-w-2xl mx-auto leading-relaxed">
              Calculate your safe calorie deficit for sustainable weight loss
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-8 md:py-12 bg-cursor-canvas-soft">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <p className="text-base text-cursor-body leading-relaxed mb-4">
              A <strong className="text-cursor-ink">calorie deficit</strong> occurs when you consume fewer calories than your body burns each day. It&apos;s the fundamental principle behind weight loss—by creating a controlled energy shortfall, your body taps into stored fat for fuel. The key word here is &quot;controlled&quot;: crash dieting or extreme deficits can backfire, slowing your metabolism and making long-term weight loss harder.
            </p>
            <p className="text-base text-cursor-body leading-relaxed mb-4">
              The <strong className="text-cursor-ink">NHS recommends a daily deficit of around 600 calories</strong> for safe, sustainable weight loss. This typically results in losing 0.5–1kg per week, which is considered healthy and maintainable. Losing weight too quickly can lead to muscle loss, nutritional deficiencies, and the dreaded rebound effect where weight piles back on.
            </p>
            <p className="text-base text-cursor-body leading-relaxed">
              Our free UK calorie deficit calculator helps you determine your maintenance calories (TDEE), then calculates the right daily intake to meet your weight loss goals safely. Whether you&apos;re aiming for steady progress or a slightly faster pace, we&apos;ll show you exactly how many calories to eat and how long it will take to reach your target weight. For a deeper dive into your metabolism, check our <Link href="/bmr-calculator" className="text-cursor-primary font-medium hover:underline">BMR calculator</Link> or use the <Link href="/" className="text-cursor-primary font-medium hover:underline">full calorie calculator</Link> for comprehensive results.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section className="py-8 md:py-12 bg-cursor-canvas">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto">
            <div className="card p-6 md:p-8">
              <h2 className="text-xl md:text-2xl font-medium text-cursor-ink mb-6 text-center">
                Calculate Your Calorie Deficit
              </h2>
              <CalorieDeficitCalculatorClient />
            </div>
          </div>
        </div>
      </section>

      {/* Safe Deficit Explainer */}
      <section className="py-8 md:py-12 bg-cursor-canvas-soft">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-normal text-cursor-ink mb-6 text-center tracking-display-lg">
              What is a Safe Calorie Deficit?
            </h2>

            <div className="space-y-3">
              <div className="card p-5">
                <h3 className="text-base font-medium text-cursor-ink mb-2">
                  The NHS 600 Calorie Rule
                </h3>
                <p className="text-sm text-cursor-body leading-relaxed">
                  The NHS recommends a deficit of approximately 600 calories per day for most adults. This creates a weekly deficit of 4,200 calories, which translates to roughly 0.5kg of fat loss per week (since 1kg of body fat equals about 7,700 calories). This approach is sustainable, preserves muscle mass, and doesn&apos;t leave you feeling constantly hungry or fatigued.
                </p>
              </div>

              <div className="card p-5">
                <h3 className="text-base font-medium text-cursor-ink mb-2">
                  Minimum Calorie Thresholds
                </h3>
                <p className="text-sm text-cursor-body leading-relaxed">
                  Women should not drop below 1,200 calories per day, and men should stay above 1,500 calories, unless under medical supervision. Going below these thresholds makes it extremely difficult to meet your nutritional needs and can slow your metabolism, making weight loss harder in the long run.
                </p>
              </div>

              <div className="card p-5">
                <h3 className="text-base font-medium text-cursor-ink mb-2">
                  Why Extreme Deficits Backfire
                </h3>
                <p className="text-sm text-cursor-body leading-relaxed">
                  Creating a deficit larger than 1,000 calories per day might seem tempting for faster results, but it often leads to muscle loss, hormonal imbalances, extreme hunger, and eventual binge eating. Your body adapts by lowering your metabolic rate, making it progressively harder to lose weight. Slow and steady truly wins the race when it comes to sustainable fat loss.
                </p>
              </div>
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
                  How do I calculate my calorie deficit?
                </h3>
                <p className="text-sm text-cursor-body leading-relaxed">
                  First, calculate your TDEE (Total Daily Energy Expenditure)—the number of calories you burn each day including activity. Then subtract your desired deficit (typically 500–600 calories for safe weight loss). The result is your daily calorie target. Our calculator does this automatically based on your age, gender, height, weight, and activity level.
                </p>
              </div>

              <div className="card p-5">
                <h3 className="text-base font-medium text-cursor-ink mb-2">
                  Is a 500 or 1000 calorie deficit better?
                </h3>
                <p className="text-sm text-cursor-body leading-relaxed">
                  A 500–600 calorie deficit (NHS recommended) is generally better for most people. It results in 0.5–1kg loss per week, which is sustainable and preserves muscle mass. A 1,000 calorie deficit can work for those with significant weight to lose, but it&apos;s harder to maintain and increases the risk of muscle loss, fatigue, and nutritional deficiencies.
                </p>
              </div>

              <div className="card p-5">
                <h3 className="text-base font-medium text-cursor-ink mb-2">
                  How long does it take to see results from a calorie deficit?
                </h3>
                <p className="text-sm text-cursor-body leading-relaxed">
                  Most people notice changes on the scale within 1–2 weeks of maintaining a consistent calorie deficit. However, visible body composition changes typically take 4–6 weeks. Remember that weight fluctuates daily due to water retention, so focus on the overall trend rather than day-to-day changes.
                </p>
              </div>

              <div className="card p-5">
                <h3 className="text-base font-medium text-cursor-ink mb-2">
                  Can I eat more on days I exercise?
                </h3>
                <p className="text-sm text-cursor-body leading-relaxed">
                  Yes, if you do significant exercise beyond your normal activity level, you can eat back some of those calories (typically 50–75% to account for overestimation). However, our calculator already factors in your general activity level, so only add extra calories for workouts that are above and beyond your usual routine.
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
            <Scale className="w-12 h-12 mx-auto mb-4 text-cursor-primary" />
            <h2 className="text-2xl md:text-3xl font-normal text-cursor-ink mb-3 tracking-display-lg">
              Need More Detailed Results?
            </h2>
            <p className="text-base text-cursor-body mb-6 max-w-2xl mx-auto">
              Get your complete calorie breakdown including BMR, TDEE, zigzag calorie cycling, and targets for weight loss, maintenance, and muscle gain—all in one place.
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
