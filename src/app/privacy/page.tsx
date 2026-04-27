import { Metadata } from 'next'
import { Shield } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy for CalorieCalculator.uk - how we handle your data and protect your privacy.',
  alternates: {
    canonical: 'https://www.caloriecalculator.uk/privacy/',
  },
}

export default function PrivacyPage() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero">
        <div className="container-custom text-center relative z-10">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-brand-wise-green rounded-pill mb-6">
            <Shield className="w-10 h-10 text-brand-dark-green" />
          </div>
          <h1 className="font-display text-5xl md:text-7xl font-black leading-[0.85] text-brand-canvas mb-4">
            Privacy Policy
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
              <h2>Introduction</h2>
              <p>
                CalorieCalculator.uk ("we", "our", or "us") is committed to protecting your privacy. 
                This Privacy Policy explains how we collect, use, and safeguard your information when 
                you visit our website.
              </p>

              <h2>Information We Collect</h2>
              
              <h3>Calculator Data</h3>
              <p>
                When you use our calorie calculator, you enter personal information such as age, gender, 
                height, and weight. <strong>This information is processed entirely in your browser and 
                is NOT transmitted to or stored on our servers.</strong> Your health data stays on your 
                device.
              </p>

              <h3>Automatically Collected Information</h3>
              <p>
                When you visit our website, we may automatically collect certain information, including:
              </p>
              <ul>
                <li>IP address (anonymized)</li>
                <li>Browser type and version</li>
                <li>Operating system</li>
                <li>Pages visited and time spent</li>
                <li>Referring website</li>
              </ul>

              <h3>Cookies</h3>
              <p>
                We use cookies and similar technologies to:
              </p>
              <ul>
                <li>Remember your preferences</li>
                <li>Analyse website traffic (Google Analytics)</li>
                <li>Display relevant advertisements (Google AdSense)</li>
              </ul>
              <p>
                You can control cookies through your browser settings. However, disabling cookies may 
                affect some website functionality.
              </p>

              <h2>How We Use Your Information</h2>
              <p>
                We use the automatically collected information to:
              </p>
              <ul>
                <li>Improve our website and user experience</li>
                <li>Analyse usage patterns and trends</li>
                <li>Maintain website security</li>
                <li>Display relevant advertisements</li>
              </ul>

              <h2>Third-Party Services</h2>
              
              <h3>Google Analytics</h3>
              <p>
                We use Google Analytics to understand how visitors use our website. Google Analytics 
                collects information anonymously and reports website trends without identifying 
                individual visitors. You can opt out using the{' '}
                <a className="text-brand-dark-green hover:underline" href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">
                  Google Analytics Opt-out Browser Add-on
                </a>.
              </p>

              <h3>Google AdSense</h3>
              <p>
                We display advertisements through Google AdSense. Google uses cookies to serve ads 
                based on your prior visits to our website or other websites. You can opt out of 
                personalised advertising by visiting{' '}
                <a className="text-brand-dark-green hover:underline" href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">
                  Google's Ad Settings
                </a>.
              </p>

              <h2>Data Security</h2>
              <p>
                We implement appropriate security measures to protect against unauthorized access, 
                alteration, disclosure, or destruction of data. However, no method of transmission 
                over the Internet is 100% secure.
              </p>

              <h2>Your Rights (GDPR)</h2>
              <p>
                Under the UK General Data Protection Regulation (UK GDPR), you have the right to:
              </p>
              <ul>
                <li>Access the personal data we hold about you</li>
                <li>Request correction of inaccurate data</li>
                <li>Request deletion of your data</li>
                <li>Object to processing of your data</li>
                <li>Request restriction of processing</li>
                <li>Data portability</li>
              </ul>
              <p>
                To exercise these rights, please contact us at{' '}
                <a className="text-brand-dark-green hover:underline" href="mailto:privacy@caloriecalculator.uk">privacy@caloriecalculator.uk</a>.
              </p>

              <h2>Children's Privacy</h2>
              <p>
                Our website is not intended for children under 15 years of age. We do not knowingly 
                collect personal information from children under 15.
              </p>

              <h2>Changes to This Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. We will notify you of any 
                changes by posting the new Privacy Policy on this page and updating the "Last 
                updated" date.
              </p>

              <h2>Contact Us</h2>
              <p>
                If you have questions about this Privacy Policy, please contact us at:
              </p>
              <ul>
                <li>Email: <a className="text-brand-dark-green hover:underline" href="mailto:privacy@caloriecalculator.uk">privacy@caloriecalculator.uk</a></li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
