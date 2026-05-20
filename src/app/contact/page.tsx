import { Metadata } from 'next'
import { Mail, MessageSquare, Clock, Send } from 'lucide-react'
import ContactForm from '@/app/contact/ContactForm'
import { CompactPageHero } from '@/components/layout/CompactPageComponents'

export const metadata: Metadata = {
  title: 'Contact Us | CalorieCalculator.uk',
  description: 'Get in touch with CalorieCalculator.uk. We\'d love to hear your feedback, questions, or suggestions about our calorie calculator.',
  alternates: {
    canonical: 'https://www.caloriecalculator.uk/contact',
  },
}

export default function ContactPage() {
  return (
    <>
      <CompactPageHero
        icon={Send}
        title="Contact Us"
        description="Have questions, feedback, or suggestions? We'd love to hear from you."
      />

      <section className="py-8 bg-brand-canvas">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto">
            {/* Contact Info */}
            <div className="grid gap-3 mb-6">
              <div className="card p-4 flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-light-mint flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-brand-dark-green" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-brand-near-black mb-1">Email</h3>
                  <p className="text-xs text-brand-warm-dark mb-1">
                    For general enquiries and feedback:
                  </p>
                  <a 
                    href="mailto:mabdul9015@gmail.com" 
                    className="text-sm text-brand-dark-green hover:underline font-medium"
                  >
                    mabdul9015@gmail.com
                  </a>
                </div>
              </div>

              <div className="card p-4 flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-light-mint flex items-center justify-center flex-shrink-0">
                  <MessageSquare className="w-5 h-5 text-brand-dark-green" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-brand-near-black mb-1">Feedback</h3>
                  <p className="text-xs text-brand-warm-dark">
                    We're always looking to improve. If you have suggestions for new features or improvements, please let us know!
                  </p>
                </div>
              </div>

              <div className="card p-4 flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-light-mint flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-brand-dark-green" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-brand-near-black mb-1">Response Time</h3>
                  <p className="text-xs text-brand-warm-dark">
                    We typically respond within 1-2 business days. For urgent matters, please indicate this in your subject line.
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="card p-5">
              <h2 className="text-xl font-bold text-brand-near-black mb-4">Send us a message</h2>
              <ContactForm />
            </div>

            {/* FAQ Note */}
            <div className="mt-6 text-center">
              <p className="text-sm text-brand-warm-dark">
                Looking for answers? Check out our{' '}
                <a href="/#faq" className="text-brand-dark-green hover:underline font-medium">
                  Frequently Asked Questions
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
