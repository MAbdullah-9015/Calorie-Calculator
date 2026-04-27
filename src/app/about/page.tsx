import { Metadata } from 'next'
import Link from 'next/link'
import { Heart, Shield, Users, Target, Info } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about CalorieCalculator.uk - the UK\'s most trusted free calorie calculator using NHS guidelines.',
  alternates: {
    canonical: 'https://www.caloriecalculator.uk/about/',
  },
}

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero">
        <div className="container-custom text-center relative z-10">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-brand-wise-green rounded-pill mb-6">
            <Info className="w-10 h-10 text-brand-dark-green" />
          </div>
          <h1 className="font-display text-5xl md:text-7xl font-black leading-[0.85] text-brand-canvas mb-6 tracking-tight">
            About CalorieCalculator.uk
          </h1>
          <p className="text-xl md:text-2xl text-brand-light-mint max-w-3xl mx-auto leading-relaxed">
            We are dedicated to helping UK residents make informed decisions about their 
            nutrition and health using evidence-based tools.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="section bg-brand-canvas">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <div className="card p-6 md:p-10 mb-10 prose prose-lg max-w-none">
              <h2>Our Mission</h2>
              <p>
                CalorieCalculator.uk was created to provide UK residents with a free, accurate, 
                and easy-to-use calorie calculator that aligns with NHS guidelines. We believe 
                everyone deserves access to quality health tools without paying subscription fees 
                or navigating confusing interfaces.
              </p>

              <h2>Why We're Different</h2>
              <p>
                Unlike many calorie calculators designed for US audiences, our tool is specifically 
                built for the UK market:
              </p>
              <ul>
                <li>
                  <strong>UK-friendly units:</strong> Enter your weight in stones and pounds, 
                  just like you would at the GP.
                </li>
                <li>
                  <strong>NHS-aligned recommendations:</strong> We use the NHS-recommended 600 kcal 
                  deficit for sustainable weight loss, not arbitrary percentages.
                </li>
                <li>
                  <strong>Evidence-based formulas:</strong> Our calculations use the Mifflin-St Jeor 
                  equation, recommended by the Academy of Nutrition and Dietetics.
                </li>
                <li>
                  <strong>No sign-up required:</strong> Get your results instantly without creating 
                  an account or providing personal information.
                </li>
              </ul>

              <h2>Our Values</h2>
            </div>

            {/* Values Grid */}
            <div className="grid md:grid-cols-2 gap-6 my-10">
              <div className="card p-6">
                <div className="w-12 h-12 rounded-pill bg-brand-light-mint flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-brand-dark-green" />
                </div>
                <h3 className="font-bold text-brand-near-black mb-2">Privacy First</h3>
                <p className="text-brand-warm-dark text-sm">
                  We don't store your personal health data. Your calculations happen in your 
                  browser and aren't sent to any server.
                </p>
              </div>
              <div className="card p-6">
                <div className="w-12 h-12 rounded-pill bg-brand-light-mint flex items-center justify-center mb-4">
                  <Target className="w-6 h-6 text-brand-dark-green" />
                </div>
                <h3 className="font-bold text-brand-near-black mb-2">Accuracy Matters</h3>
                <p className="text-brand-warm-dark text-sm">
                  We use scientifically-validated formulas and clearly explain how our 
                  calculations work.
                </p>
              </div>
              <div className="card p-6">
                <div className="w-12 h-12 rounded-pill bg-brand-light-mint flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-brand-dark-green" />
                </div>
                <h3 className="font-bold text-brand-near-black mb-2">Accessible to All</h3>
                <p className="text-brand-warm-dark text-sm">
                  Our tool is completely free, works on all devices, and is designed to be 
                  accessible to users of all abilities.
                </p>
              </div>
              <div className="card p-6">
                <div className="w-12 h-12 rounded-pill bg-brand-light-mint flex items-center justify-center mb-4">
                  <Heart className="w-6 h-6 text-brand-dark-green" />
                </div>
                <h3 className="font-bold text-brand-near-black mb-2">Health-Focused</h3>
                <p className="text-brand-warm-dark text-sm">
                  We promote sustainable, healthy approaches to weight management - never 
                  crash diets or extreme measures.
                </p>
              </div>
            </div>

            <div className="card p-6 md:p-10 prose prose-lg max-w-none">
              <h2>Important Disclaimer</h2>
              <p>
                While we strive to provide accurate information, CalorieCalculator.uk is not 
                a substitute for professional medical advice. Our calculator provides estimates 
                for educational purposes only.
              </p>
              <p>
                If you have specific health conditions, are significantly overweight, or have 
                concerns about your diet, please consult your GP or a registered dietitian 
                before making changes to your eating habits.
              </p>

              <h2>Contact Us</h2>
              <p>
                Have questions, feedback, or suggestions? We'd love to hear from you. 
                Visit our <Link href="/contact" className="text-primary-600 hover:underline">contact page</Link> to 
                get in touch.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
