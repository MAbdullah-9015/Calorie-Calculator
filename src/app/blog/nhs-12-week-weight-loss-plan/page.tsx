import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, Calendar, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'NHS 12-Week Weight Loss Plan: Complete Guide',
  description: 'Everything you need to know about the NHS weight loss plan, including weekly goals, meal ideas, and exercise recommendations for UK residents.',
  alternates: {
    canonical: 'https://www.caloriecalculator.uk/blog/nhs-12-week-weight-loss-plan/',
  },
}

export default function NHS12WeekPlanPage() {
  return (
    <article className="pb-16">
      {/* Hero */}
      <div className="gradient-primary py-12 md:py-20">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <Link href="/blog" className="inline-flex items-center gap-2 text-primary-200 hover:text-white mb-6 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>
            
            <span className="badge bg-white/20 text-white mb-4">Weight Loss</span>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 text-balance">
              NHS 12-Week Weight Loss Plan: Complete Guide
            </h1>
            
            <div className="flex flex-wrap items-center gap-4 text-primary-100">
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                10 January 2026
              </span>
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                8 min read
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container-custom py-12">
        <div className="max-w-3xl mx-auto">
          <div className="prose prose-lg prose-slate max-w-none">
            <p className="lead text-xl text-slate-600 mb-8">
              The NHS 12-Week Weight Loss Plan is a free, structured programme designed to help you 
              lose weight safely and keep it off. This comprehensive guide covers everything you need 
              to know to succeed.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">What is the NHS 12-Week Plan?</h2>
            <p className="text-slate-700 mb-6">
              The NHS Weight Loss Plan is a free 12-week guide combining diet and physical activity 
              advice. It's designed to help you lose weight at a safe, steady rate of <strong>0.5kg 
              to 1kg per week</strong>.
            </p>

            <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-6 my-8">
              <h3 className="text-lg font-semibold text-emerald-900 mb-2">Key Goals</h3>
              <ul className="text-emerald-800 space-y-2">
                <li>✓ Create a 600 calorie daily deficit</li>
                <li>✓ Build sustainable healthy eating habits</li>
                <li>✓ Increase physical activity gradually</li>
                <li>✓ Lose 6-12kg over the 12 weeks</li>
              </ul>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Calorie Targets</h2>
            <p className="text-slate-700 mb-4">
              The NHS recommends the following daily calorie intakes for weight loss:
            </p>
            <div className="grid md:grid-cols-2 gap-4 my-6">
              <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 text-center">
                <span className="text-3xl">👨</span>
                <h4 className="font-bold text-blue-900 mt-2">Men</h4>
                <p className="text-2xl font-bold text-blue-600">1,900 kcal/day</p>
              </div>
              <div className="bg-pink-50 border border-pink-100 rounded-xl p-6 text-center">
                <span className="text-3xl">👩</span>
                <h4 className="font-bold text-pink-900 mt-2">Women</h4>
                <p className="text-2xl font-bold text-pink-600">1,400 kcal/day</p>
              </div>
            </div>
            <p className="text-slate-600 text-sm mb-6">
              Note: These are general guidelines. Use our calculator for personalised targets based on 
              your height, weight, age, and activity level.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Weekly Structure</h2>
            <p className="text-slate-700 mb-4">
              Each week of the plan focuses on building healthy habits:
            </p>
            <ul className="list-disc pl-6 text-slate-700 mb-6 space-y-2">
              <li><strong>Weeks 1-2:</strong> Getting started, food diary, portion control</li>
              <li><strong>Weeks 3-4:</strong> Understanding food labels, healthy swaps</li>
              <li><strong>Weeks 5-6:</strong> Eating out, emotional eating</li>
              <li><strong>Weeks 7-8:</strong> Building exercise into your routine</li>
              <li><strong>Weeks 9-10:</strong> Overcoming setbacks, staying motivated</li>
              <li><strong>Weeks 11-12:</strong> Maintaining weight loss long-term</li>
            </ul>

            <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Exercise Recommendations</h2>
            <p className="text-slate-700 mb-4">
              The plan recommends building up to:
            </p>
            <ul className="list-disc pl-6 text-slate-700 mb-6 space-y-2">
              <li><strong>150 minutes</strong> of moderate aerobic activity per week (e.g., brisk walking, cycling)</li>
              <li><strong>Strength exercises</strong> on 2 or more days per week</li>
              <li><strong>10,000 steps</strong> per day as a target</li>
            </ul>

            <div className="bg-amber-50 border border-amber-100 rounded-xl p-6 my-8">
              <h3 className="text-lg font-semibold text-amber-900 mb-2">Start Slowly</h3>
              <p className="text-amber-800">
                If you're not currently active, start with just 10 minutes of walking per day and 
                gradually increase. Any movement is better than none!
              </p>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Tips for Success</h2>
            <ol className="list-decimal pl-6 text-slate-700 mb-6 space-y-3">
              <li><strong>Plan your meals:</strong> Write a weekly meal plan and shopping list</li>
              <li><strong>Track your progress:</strong> Use a food diary and weigh yourself weekly</li>
              <li><strong>Stay hydrated:</strong> Drink 6-8 glasses of water daily</li>
              <li><strong>Get support:</strong> Share your goals with family and friends</li>
              <li><strong>Be patient:</strong> Sustainable weight loss takes time</li>
              <li><strong>Don't ban foods:</strong> Allow treats in moderation</li>
            </ol>

            <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Resources</h2>
            <p className="text-slate-700 mb-4">
              Access the official NHS resources:
            </p>
            <ul className="list-disc pl-6 text-slate-700 mb-6 space-y-2">
              <li>
                <a href="https://www.nhs.uk/better-health/lose-weight/" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline">
                  NHS Better Health: Lose Weight
                </a>
              </li>
              <li>
                <a href="https://www.nhs.uk/live-well/eat-well/" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline">
                  NHS Eat Well Guide
                </a>
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div className="mt-12 p-8 bg-gradient-to-br from-primary-500 to-purple-600 rounded-2xl text-center">
            <h3 className="text-2xl font-bold text-white mb-3">
              Calculate Your Personal Calorie Target
            </h3>
            <p className="text-primary-100 mb-6">
              Get a personalised calorie target based on your specific details.
            </p>
            <Link href="/#calculator" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary-600 font-semibold rounded-xl hover:bg-primary-50 transition-colors">
              Use Our Calculator
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}
