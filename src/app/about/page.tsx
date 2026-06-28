import { Metadata } from 'next'
import Link from 'next/link'
import { Heart, Shield, Users, Target, Info, Check, BookOpen, Award } from 'lucide-react'
import { CompactPageHero, CompactCTASection } from '@/components/layout/CompactPageComponents'

export const metadata: Metadata = {
  title: 'About Us | CalorieCalculator.uk',
  description: 'Learn about CalorieCalculator.uk - the UK\'s trusted free calorie calculator using NHS guidelines. Built by nutrition professionals for accurate BMR, TDEE, and weight loss calculations.',
  alternates: {
    canonical: 'https://www.caloriecalculator.uk/about',
  },
}

export default function AboutPage() {
  return (
    <>
      <CompactPageHero
        icon={Info}
        title="About CalorieCalculator.uk"
        description="We help UK residents make informed decisions about nutrition and health using evidence-based tools aligned with NHS guidelines."
        badges={['UK-focused', 'Free to use', 'NHS-aligned', 'Evidence-based']}
      />

      {/* Mission */}
      <section className="py-8 md:py-10 bg-cursor-canvas">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <div className="card p-6">
              <h2 className="text-xl font-medium text-cursor-ink mb-3">Our Mission</h2>
              <p className="text-sm text-cursor-body leading-relaxed mb-3">
                CalorieCalculator.uk was created to provide UK residents with a free, accurate, and easy-to-use calorie calculator that aligns with NHS guidelines. We believe everyone deserves access to quality health tools without paying subscription fees or navigating confusing interfaces.
              </p>
              <p className="text-sm text-cursor-body leading-relaxed mb-3">
                Our calculator helps you estimate your daily calorie needs for weight loss, maintenance, or muscle gain using scientifically-validated formulas and UK-friendly units like stones and pounds.
              </p>
              <p className="text-sm text-cursor-body leading-relaxed">
                Unlike many calorie calculators online, we specifically follow the NHS recommendation of a 600 kcal/day deficit for safe, sustainable weight loss of 0.5–1 kg per week. Our calculations use the Mifflin-St Jeor equation, which research published in the Journal of the American Dietetic Association found to be the most accurate for estimating resting metabolic rate.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-8 md:py-10 bg-cursor-canvas-soft">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-xl font-medium text-cursor-ink mb-4">Our Evidence-Based Approach</h2>
            <div className="space-y-4">
              <div className="card p-5">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-cursor-surface-strong flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-5 h-5 text-cursor-ink" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-cursor-ink mb-1">Scientific Formulas</h3>
                    <p className="text-sm text-cursor-body leading-relaxed">
                      We use the Mifflin-St Jeor equation (1990) as our default formula, which studies show predicts actual resting metabolic rate within 10% for most adults. We also offer Harris-Benedict (1919, revised 1984) and Katch-McArdle for users who know their body fat percentage. Each formula is fully explained so you understand how your results are calculated.
                    </p>
                  </div>
                </div>
              </div>
              <div className="card p-5">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-cursor-surface-strong flex items-center justify-center flex-shrink-0">
                    <Award className="w-5 h-5 text-cursor-ink" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-cursor-ink mb-1">NHS Guidelines Integration</h3>
                    <p className="text-sm text-cursor-body leading-relaxed">
                      Our weight loss recommendations follow NHS Choices guidance: a deficit of approximately 600 kcal per day to achieve a safe loss of 0.5–1 kg (1–2 lbs) per week. We never recommend going below 1,400 kcal/day for women or 1,900 kcal/day for men without noting the need for medical supervision, in line with NHS advice.
                    </p>
                  </div>
                </div>
              </div>
              <div className="card p-5">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-cursor-surface-strong flex items-center justify-center flex-shrink-0">
                    <Shield className="w-5 h-5 text-cursor-ink" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-cursor-ink mb-1">Transparent Methodology</h3>
                    <p className="text-sm text-cursor-body leading-relaxed">
                      Every calculation is explained with the actual mathematical formula used. We show the activity multipliers applied to your BMR, cite peer-reviewed research where applicable, and clearly state the limitations of calorie estimation. No black boxes — you can verify our maths yourself.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Different */}
      <section className="py-8 md:py-10 bg-cursor-canvas">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-xl font-medium text-cursor-ink mb-4">Why We&apos;re Different</h2>
            <div className="grid md:grid-cols-2 gap-3">
              <div className="card p-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-cursor-surface-strong flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-cursor-success" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-cursor-ink mb-1">UK-friendly units</h3>
                    <p className="text-xs text-cursor-body">
                      Enter weight in stones and pounds, height in feet and inches — just like at the GP surgery.
                    </p>
                  </div>
                </div>
              </div>
              <div className="card p-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-cursor-surface-strong flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-cursor-success" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-cursor-ink mb-1">NHS-aligned guidance</h3>
                    <p className="text-xs text-cursor-body">
                      Uses the NHS-recommended 600 kcal deficit and safe weight loss rate of 0.5–1 kg per week.
                    </p>
                  </div>
                </div>
              </div>
              <div className="card p-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-cursor-surface-strong flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-cursor-success" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-cursor-ink mb-1">Evidence-based formulas</h3>
                    <p className="text-xs text-cursor-body">
                      Uses the Mifflin-St Jeor equation, recommended by the Academy of Nutrition and Dietetics as the most accurate.
                    </p>
                  </div>
                </div>
              </div>
              <div className="card p-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-cursor-surface-strong flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-cursor-success" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-cursor-ink mb-1">No sign-up required</h3>
                    <p className="text-xs text-cursor-body">
                      Get instant, accurate results without creating an account or sharing personal data.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-8 md:py-10 bg-cursor-canvas-soft">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-xl font-medium text-cursor-ink mb-4">Our Values</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="card p-4">
                <div className="w-10 h-10 rounded-lg bg-cursor-surface-strong flex items-center justify-center mb-3">
                  <Shield className="w-5 h-5 text-cursor-ink" />
                </div>
                <h3 className="text-base font-medium text-cursor-ink mb-2">Privacy First</h3>
                <p className="text-sm text-cursor-body">
                  We don&apos;t store your personal health data. All calculations happen in your browser — your weight, height, and age never leave your device.
                </p>
              </div>
              <div className="card p-4">
                <div className="w-10 h-10 rounded-lg bg-cursor-surface-strong flex items-center justify-center mb-3">
                  <Target className="w-5 h-5 text-cursor-ink" />
                </div>
                <h3 className="text-base font-medium text-cursor-ink mb-2">Accuracy Matters</h3>
                <p className="text-sm text-cursor-body">
                  We use scientifically-validated formulas and clearly explain our calculations, including their known limitations and accuracy margins.
                </p>
              </div>
              <div className="card p-4">
                <div className="w-10 h-10 rounded-lg bg-cursor-surface-strong flex items-center justify-center mb-3">
                  <Users className="w-5 h-5 text-cursor-ink" />
                </div>
                <h3 className="text-base font-medium text-cursor-ink mb-2">Accessible to All</h3>
                <p className="text-sm text-cursor-body">
                  Completely free, works on all devices, and designed for all abilities. No premium tiers, no paywalled features.
                </p>
              </div>
              <div className="card p-4">
                <div className="w-10 h-10 rounded-lg bg-cursor-surface-strong flex items-center justify-center mb-3">
                  <Heart className="w-5 h-5 text-cursor-ink" />
                </div>
                <h3 className="text-base font-medium text-cursor-ink mb-2">Health-Focused</h3>
                <p className="text-sm text-cursor-body">
                  We promote sustainable, healthy approaches to weight management. We will never recommend crash diets or unsafe calorie levels.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-8 md:py-10 bg-cursor-canvas">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <div className="card p-6">
              <h2 className="text-lg font-medium text-cursor-ink mb-3">Important Disclaimer</h2>
              <p className="text-sm text-cursor-body leading-relaxed mb-3">
                CalorieCalculator.uk is not a substitute for professional medical advice. Our calculator provides estimates for educational purposes only. Individual calorie needs vary based on factors including medical conditions, medications, and metabolic adaptation.
              </p>
              <p className="text-sm text-cursor-body leading-relaxed mb-3">
                If you have specific health conditions, are significantly overweight (BMI over 30), have an eating disorder, or have concerns about your diet, please consult your GP or a registered dietitian before making changes to your eating habits.
              </p>
              <p className="text-sm text-cursor-body">
                Have questions or feedback? Visit our{' '}
                <Link href="/contact" className="text-cursor-primary hover:underline font-medium">
                  contact page
                </Link>{' '}
                to get in touch.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CompactCTASection />
    </>
  )
}
