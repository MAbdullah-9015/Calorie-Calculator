import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, Calendar, Clock, Share2 } from 'lucide-react'

export const metadata: Metadata = {
  title: 'BMR vs TDEE Explained: Understanding Your Calorie Needs',
  description: 'Learn the difference between Basal Metabolic Rate (BMR) and Total Daily Energy Expenditure (TDEE), and why both matter for weight management in the UK.',
  alternates: {
    canonical: 'https://www.caloriecalculator.uk/blog/bmr-vs-tdee-explained/',
  },
}

export default function BMRvsTDEEPage() {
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
            
            <span className="badge bg-white/20 text-white mb-4">Education</span>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 text-balance">
              BMR vs TDEE Explained: Understanding Your Calorie Needs
            </h1>
            
            <div className="flex flex-wrap items-center gap-4 text-primary-100">
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                15 January 2026
              </span>
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                5 min read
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
              If you're trying to lose weight, gain muscle, or simply maintain your current weight, 
              understanding the difference between BMR and TDEE is essential. These two metrics form 
              the foundation of any successful nutrition plan.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">What is BMR?</h2>
            <p className="text-slate-700 mb-4">
              <strong>Basal Metabolic Rate (BMR)</strong> is the number of calories your body burns at 
              complete rest to maintain vital functions. This includes:
            </p>
            <ul className="list-disc pl-6 text-slate-700 mb-6 space-y-2">
              <li>Breathing and circulation</li>
              <li>Cell production and repair</li>
              <li>Brain function</li>
              <li>Temperature regulation</li>
              <li>Hormone production</li>
            </ul>
            <p className="text-slate-700 mb-6">
              Your BMR accounts for approximately <strong>60-75% of your total daily calorie burn</strong>. 
              It's influenced by factors including age, gender, height, weight, and muscle mass.
            </p>

            <div className="bg-primary-50 border border-primary-100 rounded-xl p-6 my-8">
              <h3 className="text-lg font-semibold text-primary-900 mb-2">Example BMR Calculation</h3>
              <p className="text-primary-800">
                A 30-year-old man who is 175cm tall and weighs 70kg would have a BMR of approximately 
                <strong> 1,680 kcal/day</strong> using the Mifflin-St Jeor equation.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">What is TDEE?</h2>
            <p className="text-slate-700 mb-4">
              <strong>Total Daily Energy Expenditure (TDEE)</strong> is your BMR plus all the additional 
              calories you burn through:
            </p>
            <ul className="list-disc pl-6 text-slate-700 mb-6 space-y-2">
              <li><strong>Physical activity:</strong> Exercise and daily movement</li>
              <li><strong>Non-Exercise Activity Thermogenesis (NEAT):</strong> Fidgeting, walking, standing</li>
              <li><strong>Thermic Effect of Food (TEF):</strong> Energy used to digest food</li>
            </ul>
            <p className="text-slate-700 mb-6">
              TDEE represents the <strong>total number of calories you burn each day</strong> and is 
              the key number for weight management.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Why TDEE Matters More for Weight Loss</h2>
            <p className="text-slate-700 mb-6">
              While BMR is useful for understanding your base metabolism, <strong>TDEE is the number 
              you need for weight management</strong>:
            </p>
            <ul className="list-disc pl-6 text-slate-700 mb-6 space-y-2">
              <li><strong>To lose weight:</strong> Eat fewer calories than your TDEE</li>
              <li><strong>To maintain weight:</strong> Eat approximately your TDEE</li>
              <li><strong>To gain weight:</strong> Eat more calories than your TDEE</li>
            </ul>

            <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-6 my-8">
              <h3 className="text-lg font-semibold text-emerald-900 mb-2">NHS Recommendation</h3>
              <p className="text-emerald-800">
                The NHS recommends a daily deficit of <strong>600 calories below your TDEE</strong> for 
                sustainable weight loss. This typically results in losing 0.5-1kg per week.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">How Activity Level Affects Your TDEE</h2>
            <p className="text-slate-700 mb-4">
              Your TDEE is calculated by multiplying your BMR by an activity factor:
            </p>
            <div className="overflow-x-auto my-6">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="border border-slate-200 px-4 py-2 text-left">Activity Level</th>
                    <th className="border border-slate-200 px-4 py-2 text-left">Factor</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-slate-200 px-4 py-2">Sedentary (little/no exercise)</td>
                    <td className="border border-slate-200 px-4 py-2">BMR × 1.2</td>
                  </tr>
                  <tr className="bg-slate-50">
                    <td className="border border-slate-200 px-4 py-2">Lightly active (1-3 days/week)</td>
                    <td className="border border-slate-200 px-4 py-2">BMR × 1.375</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 px-4 py-2">Moderately active (3-5 days/week)</td>
                    <td className="border border-slate-200 px-4 py-2">BMR × 1.55</td>
                  </tr>
                  <tr className="bg-slate-50">
                    <td className="border border-slate-200 px-4 py-2">Very active (6-7 days/week)</td>
                    <td className="border border-slate-200 px-4 py-2">BMR × 1.725</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 px-4 py-2">Extra active (physical job)</td>
                    <td className="border border-slate-200 px-4 py-2">BMR × 1.9</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Key Takeaways</h2>
            <ul className="list-disc pl-6 text-slate-700 mb-6 space-y-2">
              <li><strong>BMR</strong> = Calories burned at complete rest</li>
              <li><strong>TDEE</strong> = BMR + activity + food digestion</li>
              <li>Use <strong>TDEE</strong> as your baseline for weight management</li>
              <li>A <strong>600 kcal deficit</strong> from TDEE is NHS-recommended for weight loss</li>
              <li>Accuracy improves when you honestly assess your activity level</li>
            </ul>
          </div>

          {/* CTA */}
          <div className="mt-12 p-8 bg-gradient-to-br from-primary-500 to-purple-600 rounded-2xl text-center">
            <h3 className="text-2xl font-bold text-white mb-3">
              Calculate Your BMR & TDEE
            </h3>
            <p className="text-primary-100 mb-6">
              Use our free calculator to find your personalised calorie targets.
            </p>
            <Link href="/#calculator" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary-600 font-semibold rounded-xl hover:bg-primary-50 transition-colors">
              Try the Calculator
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}
