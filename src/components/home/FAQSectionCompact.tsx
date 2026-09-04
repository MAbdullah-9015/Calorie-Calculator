'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const faqs = [
  {
    question: 'How many calories should I eat to lose weight in the UK?',
    answer: 'The NHS recommends a deficit of about 600 calories per day below your maintenance level. For most men, this means around 1,900 kcal/day, and for women about 1,400 kcal/day. Use our calculator for your personalized target based on your age, height, weight, and activity level.',
  },
  {
    question: 'What is the difference between BMR and TDEE?',
    answer: 'BMR (Basal Metabolic Rate) is the number of calories your body burns at complete rest just to maintain vital functions. TDEE (Total Daily Energy Expenditure) is your BMR multiplied by your activity level, representing your total daily calorie burn. Always use TDEE for weight management goals.',
  },
  {
    question: 'Which BMR formula should I use?',
    answer: 'Mifflin-St Jeor is the most accurate for the general population and is our recommended default. Use Harris-Benedict if you prefer the classic approach. Choose Katch-McArdle only if you know your body fat percentage accurately, as it accounts for lean body mass.',
  },
  {
    question: 'Is it safe to eat 1200 calories a day?',
    answer: 'The NHS advises against going below 1,200 kcal/day for women and 1,500 kcal/day for men without medical supervision. Very low calorie diets can lead to nutrient deficiencies and muscle loss. Always aim for a moderate, sustainable deficit of 500-600 calories per day.',
  },
  {
    question: 'How do I use stones and pounds in the calculator?',
    answer: 'Select "UK (St/Lbs)" from the unit tabs. You can then enter your weight in stones and pounds separately. For example, if you weigh 11 stone 7 pounds, enter 11 in the stones field and 7 in the pounds field. The calculator will handle the conversion automatically.',
  },
  {
    question: 'What are maintenance calories?',
    answer: 'Maintenance calories are the number of calories you need to eat each day to maintain your current weight. This is your TDEE. Eat less than this to lose weight, or more to gain weight. Our calculator shows your maintenance level along with weight loss and gain targets.',
  },
  {
    question: 'How fast should I lose weight according to NHS guidelines?',
    answer: 'The NHS recommends losing 0.5 to 1kg (1 to 2 pounds) per week for safe, sustainable weight loss. This requires a daily calorie deficit of approximately 500-600 calories. Faster weight loss can lead to muscle loss and is harder to maintain long-term.',
  },
  {
    question: 'What is zigzag calorie cycling?',
    answer: 'Zigzag calorie cycling alternates between higher and lower calorie days while maintaining the same weekly average. For example, eating 1,800 calories some days and 1,400 on others instead of 1,600 every day. This can help with diet adherence and may prevent metabolic adaptation.',
  },
]

export function FAQSectionCompact() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="py-8 md:py-10 bg-cursor-canvas">
      <div className="container-custom">
        <h2 className="font-display text-2xl md:text-3xl font-medium text-cursor-ink mb-2 text-center tracking-display-lg">
          Frequently asked questions
        </h2>
        <p className="text-sm text-cursor-body mb-6 text-center">Common questions about calorie calculation and weight management</p>

        <div className="max-w-3xl mx-auto space-y-2">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-cursor-hairline rounded-lg overflow-hidden bg-cursor-surface-card">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-4 text-left hover:bg-cursor-canvas-soft transition-colors"
              >
                <span className="font-medium text-cursor-ink text-sm pr-4">{faq.question}</span>
                <ChevronDown className={cn(
                  "w-5 h-5 text-cursor-muted transition-transform flex-shrink-0",
                  openIndex === index && "rotate-180"
                )} />
              </button>
              {openIndex === index && (
                <div className="px-4 pb-4 border-t border-cursor-hairline bg-cursor-canvas-soft">
                  <p className="text-sm text-cursor-body mt-3 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
