import { Metadata } from 'next'
import { AlertTriangle } from 'lucide-react'
import { CompactPageHero } from '@/components/layout/CompactPageComponents'

export const metadata: Metadata = {
  title: 'Medical Disclaimer | CalorieCalculator.uk',
  description: 'Medical disclaimer for CalorieCalculator.uk - important information about the limitations of our calorie calculator and health estimates.',
  alternates: {
    canonical: 'https://www.caloriecalculator.uk/disclaimer',
  },
}

export default function DisclaimerPage() {
  return (
    <>
      <CompactPageHero
        icon={AlertTriangle}
        title="Medical Disclaimer"
        description="Important information about the limitations of our service"
      />

      <section className="py-8 bg-brand-canvas">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            {/* Alert Box */}
            <div className="card bg-amber-50 border-amber-200 p-4 mb-6 flex gap-3">
              <AlertTriangle className="w-6 h-6 text-amber-600 flex-shrink-0" />
              <div>
                <h2 className="text-base font-bold text-brand-near-black mb-1">This is Not Medical Advice</h2>
                <p className="text-sm text-brand-warm-dark">
                  CalorieCalculator.uk is designed for general educational purposes only. Always consult a qualified healthcare professional before making changes to your diet or exercise routine.
                </p>
              </div>
            </div>

            <div className="card p-5 article-content">
              <h2>General Disclaimer</h2>
              <p>
                The information provided by CalorieCalculator.uk is for general informational and educational purposes only. It is not intended to be, and should not be construed as, medical advice, professional diagnosis, opinion, or treatment.
              </p>

              <h2>Limitations of Calculator Results</h2>
              <p>
                Our calorie calculator provides <strong>estimates</strong> based on scientifically-validated formulas including:
              </p>
              <ul>
                <li>Mifflin-St Jeor Equation</li>
                <li>Revised Harris-Benedict Equation</li>
                <li>Katch-McArdle Formula</li>
              </ul>
              <p>
                However, these formulas have inherent limitations:
              </p>
              <ul>
                <li>
                  <strong>They are population averages:</strong> Individual metabolism varies significantly due to genetics, health conditions, medications, and other factors not captured by these equations.
                </li>
                <li>
                  <strong>Activity level is self-reported:</strong> Many people overestimate or underestimate their activity levels, leading to inaccurate results.
                </li>
                <li>
                  <strong>Body composition matters:</strong> Muscle mass, body fat percentage, and distribution affect actual calorie needs in ways standard formulas cannot fully capture.
                </li>
              </ul>

              <h2>Who Should Seek Professional Advice</h2>
              <p>
                You should consult a GP, registered dietitian, or other qualified healthcare professional before using this calculator or making dietary changes if you:
              </p>
              <ul>
                <li>Have any medical conditions (diabetes, heart disease, kidney disease, etc.)</li>
                <li>Are taking medications that affect metabolism or appetite</li>
                <li>Have a history of eating disorders</li>
                <li>Are pregnant or breastfeeding</li>
                <li>Are significantly overweight (BMI over 40)</li>
                <li>Are under 18 years of age</li>
                <li>Are over 65 years of age</li>
                <li>Have recently had surgery</li>
                <li>Are planning to consume fewer than 1,200 calories per day</li>
              </ul>

              <h2>NHS Recommendation Context</h2>
              <p>
                When we refer to "NHS recommended" calorie deficits (600 kcal/day), we are referencing general NHS guidelines for the average adult. These guidelines:
              </p>
              <ul>
                <li>Are based on average population data</li>
                <li>May not be appropriate for everyone</li>
                <li>Should be discussed with a healthcare provider for your specific situation</li>
              </ul>

              <h2>No Doctor-Patient Relationship</h2>
              <p>
                Using CalorieCalculator.uk does not create a doctor-patient or healthcare provider-patient relationship. The information provided should not replace the relationship you have with your healthcare providers.
              </p>

              <h2>Accuracy Not Guaranteed</h2>
              <p>
                While we make every effort to ensure our calculations are accurate and based on the latest scientific evidence, we cannot guarantee that the information is correct, complete, or current. We assume no liability for any errors or omissions.
              </p>

              <h2>Use at Your Own Risk</h2>
              <p>
                You assume full responsibility for how you choose to use the information provided. Any reliance you place on such information is strictly at your own risk.
              </p>

              <h2>Emergency Situations</h2>
              <p>
                If you are experiencing a medical emergency, please call 999 or go to your nearest A&E immediately. Do not use this website for emergency medical situations.
              </p>

              <h2>Contact</h2>
              <p>
                If you have questions about this disclaimer, please contact us at{' '}
                <a className="text-brand-dark-green hover:underline" href="mailto:legal@caloriecalculator.uk">legal@caloriecalculator.uk</a>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
