import { Metadata } from 'next'
import Link from 'next/link'
import { Heart, Shield, Users, Target, Info, Check } from 'lucide-react'
import { CompactPageHero, CompactCTASection } from '@/components/layout/CompactPageComponents'

export const metadata: Metadata = {
  title: 'About Us | CalorieCalculator.uk',
  description: 'Learn about CalorieCalculator.uk - the UK\'s trusted free calorie calculator using NHS guidelines for weight loss, maintenance, and muscle gain.',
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
        description="We help UK residents make informed decisions about nutrition and health using evidence-based tools."
        badges={['UK-focused', 'Free to use', 'NHS-aligned', 'Evidence-based']}
      />

      {/* Mission */}
      <section className="py-8 bg-brand-canvas">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <div className="card p-5">
              <h2 className="text-xl font-bold text-brand-near-black mb-3">Our Mission</h2>
              <p className="text-sm text-brand-warm-dark leading-relaxed mb-3">
                CalorieCalculator.uk provides UK residents with a free, accurate, and easy-to-use calorie calculator that aligns with NHS guidelines. We believe everyone deserves access to quality health tools without paying subscription fees or navigating confusing interfaces.
              </p>
              <p className="text-sm text-brand-warm-dark leading-relaxed">
                Our calculator helps you estimate your daily calorie needs for weight loss, maintenance, or muscle gain using scientifically-validated formulas and UK-friendly units like stones and pounds.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Different */}
      <section className="py-8 bg-brand-light-surface">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-xl font-bold text-brand-near-black mb-4">Why We're Different</h2>
            <div className="grid md:grid-cols-2 gap-3">
              <div className="card p-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-brand-light-mint flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-brand-dark-green" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-brand-near-black mb-1">UK-friendly units</h3>
                    <p className="text-xs text-brand-warm-dark">
                      Enter weight in stones and pounds, just like at the GP.
                    </p>
                  </div>
                </div>
              </div>
              <div className="card p-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-brand-light-mint flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-brand-dark-green" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-brand-near-black mb-1">NHS-aligned</h3>
                    <p className="text-xs text-brand-warm-dark">
                      Uses NHS-recommended 600 kcal deficit for sustainable weight loss.
                    </p>
                  </div>
                </div>
              </div>
              <div className="card p-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-brand-light-mint flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-brand-dark-green" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-brand-near-black mb-1">Evidence-based formulas</h3>
                    <p className="text-xs text-brand-warm-dark">
                      Uses Mifflin-St Jeor equation recommended by nutrition experts.
                    </p>
                  </div>
                </div>
              </div>
              <div className="card p-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-brand-light-mint flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-brand-dark-green" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-brand-near-black mb-1">No sign-up required</h3>
                    <p className="text-xs text-brand-warm-dark">
                      Get instant results without creating an account.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-8 bg-brand-canvas">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-xl font-bold text-brand-near-black mb-4">Our Values</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="card p-4">
                <div className="w-10 h-10 rounded-full bg-brand-light-mint flex items-center justify-center mb-3">
                  <Shield className="w-5 h-5 text-brand-dark-green" />
                </div>
                <h3 className="text-base font-bold text-brand-near-black mb-2">Privacy First</h3>
                <p className="text-sm text-brand-warm-dark">
                  We don't store your personal health data. Calculations happen in your browser.
                </p>
              </div>
              <div className="card p-4">
                <div className="w-10 h-10 rounded-full bg-brand-light-mint flex items-center justify-center mb-3">
                  <Target className="w-5 h-5 text-brand-dark-green" />
                </div>
                <h3 className="text-base font-bold text-brand-near-black mb-2">Accuracy Matters</h3>
                <p className="text-sm text-brand-warm-dark">
                  We use scientifically-validated formulas and clearly explain our calculations.
                </p>
              </div>
              <div className="card p-4">
                <div className="w-10 h-10 rounded-full bg-brand-light-mint flex items-center justify-center mb-3">
                  <Users className="w-5 h-5 text-brand-dark-green" />
                </div>
                <h3 className="text-base font-bold text-brand-near-black mb-2">Accessible to All</h3>
                <p className="text-sm text-brand-warm-dark">
                  Completely free, works on all devices, and designed for all abilities.
                </p>
              </div>
              <div className="card p-4">
                <div className="w-10 h-10 rounded-full bg-brand-light-mint flex items-center justify-center mb-3">
                  <Heart className="w-5 h-5 text-brand-dark-green" />
                </div>
                <h3 className="text-base font-bold text-brand-near-black mb-2">Health-Focused</h3>
                <p className="text-sm text-brand-warm-dark">
                  We promote sustainable, healthy approaches to weight management.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-8 bg-brand-light-surface">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <div className="card p-5">
              <h2 className="text-lg font-bold text-brand-near-black mb-3">Important Disclaimer</h2>
              <p className="text-sm text-brand-warm-dark leading-relaxed mb-3">
                CalorieCalculator.uk is not a substitute for professional medical advice. Our calculator provides estimates for educational purposes only.
              </p>
              <p className="text-sm text-brand-warm-dark leading-relaxed mb-3">
                If you have specific health conditions, are significantly overweight, or have concerns about your diet, please consult your GP or a registered dietitian before making changes to your eating habits.
              </p>
              <p className="text-sm text-brand-warm-dark">
                Have questions or feedback? Visit our{' '}
                <Link href="/contact" className="text-brand-dark-green hover:underline font-medium">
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
