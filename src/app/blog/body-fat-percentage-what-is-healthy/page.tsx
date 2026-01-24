import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Body Fat Percentage: What Is Healthy & How to Measure',
  description: 'Learn what body fat percentage means, healthy ranges for men and women, and accurate ways to measure your body composition.',
  alternates: {
    canonical: 'https://www.caloriecalculator.uk/blog/body-fat-percentage-what-is-healthy/',
  },
}

export default function BlogPost() {
  return (
    <>
      <section className="page-hero">
        <div className="container-custom relative z-10">
          <Link href="/blog" className="inline-flex items-center gap-2 text-emerald-100 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>
          <div className="flex items-center gap-4 text-emerald-100 text-sm mb-4">
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              12 Dec 2025
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              7 min read
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Body Fat Percentage: What Is Healthy & How to Measure
          </h1>
          <p className="text-xl text-emerald-100 max-w-3xl">
            Understanding body fat percentage and healthy ranges for men and women.
          </p>
        </div>
      </section>

      <article className="py-12 md:py-16">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto prose">
            <p>
              While the scale tells you how much you weigh, it does not reveal what that weight is made of. 
              Body fat percentage gives you a clearer picture of your body composition, the ratio of fat 
              mass to lean mass (muscle, bone, organs, water).
            </p>

            <h2>Why Body Fat Percentage Matters</h2>
            <p>
              Two people can weigh the same but look completely different. Someone with more muscle and 
              less fat will appear leaner and more toned. Body fat percentage helps you:
            </p>
            <ul>
              <li>Track real progress beyond the scale</li>
              <li>Set realistic physique goals</li>
              <li>Understand health risks associated with body fat</li>
              <li>Optimise nutrition and training</li>
            </ul>

            <h2>Healthy Body Fat Ranges</h2>

            <h3>For Women</h3>
            <table>
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Body Fat %</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Essential Fat</td>
                  <td>10-13%</td>
                </tr>
                <tr>
                  <td>Athletes</td>
                  <td>14-20%</td>
                </tr>
                <tr>
                  <td>Fitness</td>
                  <td>21-24%</td>
                </tr>
                <tr>
                  <td>Average (Healthy)</td>
                  <td>25-31%</td>
                </tr>
                <tr>
                  <td>Obese</td>
                  <td>32%+</td>
                </tr>
              </tbody>
            </table>

            <h3>For Men</h3>
            <table>
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Body Fat %</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Essential Fat</td>
                  <td>2-5%</td>
                </tr>
                <tr>
                  <td>Athletes</td>
                  <td>6-13%</td>
                </tr>
                <tr>
                  <td>Fitness</td>
                  <td>14-17%</td>
                </tr>
                <tr>
                  <td>Average (Healthy)</td>
                  <td>18-24%</td>
                </tr>
                <tr>
                  <td>Obese</td>
                  <td>25%+</td>
                </tr>
              </tbody>
            </table>

            <p>
              Women naturally carry more body fat than men due to hormonal differences and essential fat 
              for reproductive health. Dropping below essential fat levels is dangerous and unsustainable.
            </p>

            <h2>What Each Range Looks Like</h2>

            <h3>Men</h3>
            <ul>
              <li><strong>6-9%:</strong> Competition bodybuilder level. Visible abs, vascularity, muscle striations. Not sustainable long-term.</li>
              <li><strong>10-14%:</strong> Visible abs, athletic look. Sustainable for some with effort.</li>
              <li><strong>15-19%:</strong> Some ab definition in good lighting. Healthy and sustainable.</li>
              <li><strong>20-24%:</strong> Soft appearance, no visible abs but healthy range.</li>
              <li><strong>25%+:</strong> Significant fat accumulation, increased health risks.</li>
            </ul>

            <h3>Women</h3>
            <ul>
              <li><strong>14-17%:</strong> Competition level. Very lean, visible muscle definition. Difficult to maintain.</li>
              <li><strong>18-22%:</strong> Athletic, some ab visibility. Achievable with dedication.</li>
              <li><strong>23-27%:</strong> Fit appearance, healthy and sustainable for most.</li>
              <li><strong>28-32%:</strong> Average healthy woman, soft appearance.</li>
              <li><strong>33%+:</strong> Increased health risks.</li>
            </ul>

            <h2>How to Measure Body Fat</h2>

            <h3>Most Accurate Methods</h3>

            <h4>DEXA Scan</h4>
            <p>
              Dual-energy X-ray absorptiometry. The gold standard for body composition. Accurate to within 
              1-2%. Available privately in the UK for around 100-150 pounds. Shows fat distribution and bone density.
            </p>

            <h4>Hydrostatic Weighing</h4>
            <p>
              Underwater weighing based on body density. Very accurate but less accessible. Rarely available 
              to the general public.
            </p>

            <h4>Bod Pod</h4>
            <p>
              Air displacement plethysmography. Similar accuracy to hydrostatic weighing. Available at some 
              UK universities and private clinics.
            </p>

            <h3>Moderately Accurate Methods</h3>

            <h4>Skinfold Callipers</h4>
            <p>
              Measures fat at specific body sites. Accuracy depends on the tester skill. Relatively 
              inexpensive but requires training to use properly. Good for tracking changes over time 
              when done consistently.
            </p>

            <h4>Bioelectrical Impedance Analysis (BIA)</h4>
            <p>
              Found in smart scales and handheld devices. Sends a small electrical current through the body. 
              Affected by hydration, food intake, and exercise. Can vary by 5% or more. Best used for 
              tracking trends rather than absolute values.
            </p>

            <h3>Estimation Methods</h3>

            <h4>Navy Method</h4>
            <p>
              Uses neck and waist measurements (plus hip for women). Formula-based calculation. 
              Reasonably accurate for most people and free to do at home.
            </p>

            <h4>Visual Estimation</h4>
            <p>
              Comparing yourself to reference photos. Least accurate but can give a rough idea. 
              Useful for setting realistic goals.
            </p>

            <h2>Tips for Accurate Measurements</h2>
            <ul>
              <li>Measure at the same time of day</li>
              <li>Use the same method consistently</li>
              <li>For BIA devices: measure in the morning, fasted, after using the toilet</li>
              <li>Avoid measuring after exercise or sauna</li>
              <li>Track trends over weeks, not daily fluctuations</li>
            </ul>

            <h2>Body Fat vs BMI</h2>
            <p>
              BMI (Body Mass Index) only considers height and weight. It cannot distinguish between fat 
              and muscle. A muscular person might have a high BMI but healthy body fat. Conversely, 
              someone with normal BMI could have high body fat (skinny fat).
            </p>
            <p>
              Body fat percentage is a better indicator of health and physique than BMI alone.
            </p>

            <h2>How to Lower Body Fat</h2>
            <ul>
              <li><strong>Calorie deficit:</strong> Eat fewer calories than you burn</li>
              <li><strong>Adequate protein:</strong> 1.6-2.2g per kg bodyweight to preserve muscle</li>
              <li><strong>Resistance training:</strong> Essential for maintaining muscle while losing fat</li>
              <li><strong>Cardio:</strong> Helps increase calorie burn</li>
              <li><strong>Sleep:</strong> Poor sleep promotes muscle loss and fat retention</li>
              <li><strong>Patience:</strong> Aim for 0.5-1% body fat loss per month</li>
            </ul>

            <h2>The Bottom Line</h2>
            <p>
              Body fat percentage gives you a more complete picture of health and fitness than weight alone. 
              For most people, the healthy range is 18-24% for men and 25-31% for women. Use consistent 
              measurement methods to track progress over time, and focus on sustainable fat loss through 
              proper nutrition and resistance training.
            </p>
          </div>
        </div>
      </article>

      <section className="py-12 bg-gray-50">
        <div className="container-custom text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Calculate Your Daily Calorie Needs
          </h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Use our free NHS-aligned calorie calculator to find your personalised daily targets.
          </p>
          <Link href="/#calculator" className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-semibold rounded-xl hover:bg-emerald-700 transition-colors">
            Try Our Calculator
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  )
}
