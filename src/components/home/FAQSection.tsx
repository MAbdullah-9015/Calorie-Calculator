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
    <section className="section bg-white">
      <div className="container-custom">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-charcoal-900 mb-8 text-center">
            Frequently Asked Questions
          </h2>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-lime-50 border border-lime-200 rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left min-h-[64px]"
                >
                  <span className="font-semibold text-charcoal-900 pr-4">{faq.question}</span>
                  <div className={cn(
                    "w-8 h-8 rounded-full bg-lime-200 flex items-center justify-center flex-shrink-0 transition-transform duration-200",
                    openIndex === index && "rotate-180"
                  )}>
                    <ChevronDown className="w-4 h-4 text-lime-700" />
                  </div>
                </button>
                {openIndex === index && (
                  <div className="px-5 pb-5">
                    <p className="text-charcoal-600 text-sm leading-relaxed">{faq.answer}</p>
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
