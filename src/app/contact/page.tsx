import { Metadata } from 'next'
import { Mail, MessageSquare, Clock, Send } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with CalorieCalculator.uk. We\'d love to hear your feedback, questions, or suggestions.',
  alternates: {
    canonical: 'https://www.caloriecalculator.uk/contact/',
  },
}

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero">
        <div className="container-custom text-center relative z-10">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-sm rounded-2xl mb-6">
            <Send className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
            Contact Us
          </h1>
          <p className="text-xl md:text-2xl text-emerald-100 max-w-3xl mx-auto leading-relaxed">
            Have questions, feedback, or suggestions? We would love to hear from you.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto">
            {/* Contact Info Cards */}
            <div className="grid gap-6 mb-12">
              <div className="card p-6 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">Email</h3>
                  <p className="text-slate-600 mb-2">
                    For general enquiries and feedback:
                  </p>
                  <a 
                    href="mailto:hello@caloriecalculator.uk" 
                    className="text-primary-600 hover:underline font-medium"
                  >
                    hello@caloriecalculator.uk
                  </a>
                </div>
              </div>

              <div className="card p-6 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center flex-shrink-0">
                  <MessageSquare className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">Feedback</h3>
                  <p className="text-slate-600">
                    We're always looking to improve. If you have suggestions for new features 
                    or improvements to our calculator, please let us know!
                  </p>
                </div>
              </div>

              <div className="card p-6 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">Response Time</h3>
                  <p className="text-slate-600">
                    We typically respond to emails within 1-2 business days. For urgent matters, 
                    please indicate this in your subject line.
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="card p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Send us a message</h2>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="label">Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      className="input" 
                      placeholder="Your name"
                      required 
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="label">Email</label>
                    <input 
                      type="email" 
                      id="email" 
                      className="input" 
                      placeholder="your@email.com"
                      required 
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="label">Subject</label>
                  <select id="subject" className="select">
                    <option value="">Select a topic</option>
                    <option value="feedback">General Feedback</option>
                    <option value="bug">Report a Bug</option>
                    <option value="feature">Feature Request</option>
                    <option value="question">Question</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="label">Message</label>
                  <textarea 
                    id="message" 
                    className="input min-h-[150px] resize-y" 
                    placeholder="Your message..."
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn-primary w-full justify-center">
                  Send Message
                </button>
              </form>
            </div>

            {/* FAQ Note */}
            <div className="mt-8 text-center">
              <p className="text-slate-600">
                Looking for answers? Check out our{' '}
                <a href="/#faq" className="text-primary-600 hover:underline font-medium">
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
