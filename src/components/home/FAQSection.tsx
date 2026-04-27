'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const faqs = [
  {
    question: 'How many calories should I eat to lose weight?',
    answer: 'The NHS recommends eating about 600 calories less than your maintenance level. For most men, this is around 1,900 kcal/day, and for women about 1,400 kcal/day. Use our calculator for a personalized target.',
  },
  {
    question: 'What is BMR vs TDEE?',
    answer: 'BMR (Basal Metabolic Rate) is calories burned at rest. TDEE (Total Daily Energy Expenditure) is BMR plus calories from activities. TDEE is what you use for weight management.',
  },
  {
    question: 'Which BMR formula is best?',
    answer: 'Mifflin-St Jeor is most accurate for the general population. Use Katch-McArdle if you know your body fat percentage.',
  },
  {
    question: 'How fast should I lose weight?',
    answer: 'The NHS recommends 0.5-1kg per week. This requires a daily deficit of about 500-600 calories.',
  },
  {
    question: 'What is zigzag calorie cycling?',
    answer: 'Alternating between higher and lower calorie days while keeping the weekly average the same. Can help with diet adherence.',
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="section bg-brand-canvas">
      <div className="container-custom">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-display text-4xl md:text-5xl font-black leading-[0.9] text-brand-near-black mb-8 text-center">
            Frequently Asked Questions
          </h2>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div key={index} className="card">
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-4 text-left"
                >
                  <span className="font-medium text-brand-near-black">{faq.question}</span>
                  <ChevronDown className={cn(
                    "w-5 h-5 text-brand-gray transition-transform",
                    openIndex === index && "rotate-180"
                  )} />
                </button>
                {openIndex === index && (
                  <div className="px-4 pb-4">
                    <p className="text-brand-warm-dark text-sm">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
