import { Metadata } from 'next'
import { FileText } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms of service for using CalorieCalculator.uk - the UK\'s free calorie calculator.',
  alternates: {
    canonical: 'https://www.caloriecalculator.uk/terms/',
  },
}

export default function TermsPage() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero">
        <div className="container-custom text-center relative z-10">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-brand-wise-green rounded-pill mb-6">
            <FileText className="w-10 h-10 text-brand-dark-green" />
          </div>
          <h1 className="font-display text-5xl md:text-7xl font-black leading-[0.85] text-brand-canvas mb-4">
            Terms of Service
          </h1>
          <p className="text-brand-light-mint">
            Last updated: January 2026
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="section bg-brand-canvas">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <div className="card p-6 md:p-10 prose prose-lg max-w-none">
              <h2>Agreement to Terms</h2>
              <p>
                By accessing and using CalorieCalculator.uk, you agree to be bound by these Terms 
                of Service and all applicable laws and regulations. If you do not agree with any 
                of these terms, you are prohibited from using this site.
              </p>

              <h2>Use of Our Service</h2>
              <p>
                Our calorie calculator and related content are provided for informational and 
                educational purposes only. By using our service, you agree that:
              </p>
              <ul>
                <li>You are at least 15 years of age</li>
                <li>You will use the calculator for personal, non-commercial purposes only</li>
                <li>You understand the results are estimates and not medical advice</li>
                <li>You will not attempt to hack, disrupt, or damage our website</li>
              </ul>

              <h2>Medical Disclaimer</h2>
              <p>
                <strong>CalorieCalculator.uk does not provide medical advice.</strong> The information 
                and calculations provided are for general informational purposes only and should not 
                be considered as a substitute for professional medical advice, diagnosis, or treatment.
              </p>
              <p>
                Always seek the advice of your GP or other qualified health provider with any 
                questions you may have regarding your diet, nutrition, or health condition. Never 
                disregard professional medical advice or delay in seeking it because of something 
                you have read on this website.
              </p>

              <h2>Accuracy of Information</h2>
              <p>
                While we strive to provide accurate calorie calculations based on scientifically-validated 
                formulas (Mifflin-St Jeor, Harris-Benedict, Katch-McArdle), we cannot guarantee the 
                accuracy of results for every individual. Actual calorie needs may vary based on factors 
                not captured by our calculator.
              </p>

              <h2>Intellectual Property</h2>
              <p>
                The content on CalorieCalculator.uk, including but not limited to text, graphics, 
                logos, and software, is the property of CalorieCalculator.uk and is protected by 
                UK and international copyright laws.
              </p>
              <p>
                You may not:
              </p>
              <ul>
                <li>Copy, modify, or distribute our content without permission</li>
                <li>Use our content for commercial purposes</li>
                <li>Remove any copyright or proprietary notices</li>
                <li>Create derivative works based on our content</li>
              </ul>

              <h2>Third-Party Links</h2>
              <p>
                Our website may contain links to third-party websites, including NHS resources. 
                We are not responsible for the content or privacy practices of these external sites.
              </p>

              <h2>Advertisements</h2>
              <p>
                We display advertisements through Google AdSense to support the free operation of 
                our service. We are not responsible for the content of third-party advertisements. 
                The presence of an advertisement does not imply endorsement by CalorieCalculator.uk.
              </p>

              <h2>Limitation of Liability</h2>
              <p>
                To the fullest extent permitted by applicable law, CalorieCalculator.uk shall not 
                be liable for any indirect, incidental, special, consequential, or punitive damages, 
                or any loss of profits or revenues, whether incurred directly or indirectly, or any 
                loss of data, use, goodwill, or other intangible losses.
              </p>

              <h2>Indemnification</h2>
              <p>
                You agree to indemnify and hold harmless CalorieCalculator.uk and its affiliates 
                from any claims, losses, damages, liabilities, including legal fees, arising out 
                of your use of our website or violation of these Terms.
              </p>

              <h2>Modifications to Service</h2>
              <p>
                We reserve the right to modify, suspend, or discontinue any part of our service 
                at any time without notice. We shall not be liable to you or any third party for 
                any modification, suspension, or discontinuance of the service.
              </p>

              <h2>Changes to Terms</h2>
              <p>
                We may revise these Terms of Service at any time without notice. By continuing to 
                use our website after changes are posted, you agree to be bound by the revised terms.
              </p>

              <h2>Governing Law</h2>
              <p>
                These Terms shall be governed by and construed in accordance with the laws of 
                England and Wales, without regard to its conflict of law provisions.
              </p>

              <h2>Contact Information</h2>
              <p>
                If you have any questions about these Terms of Service, please contact us at{' '}
                <a className="text-brand-dark-green hover:underline" href="mailto:legal@caloriecalculator.uk">legal@caloriecalculator.uk</a>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
