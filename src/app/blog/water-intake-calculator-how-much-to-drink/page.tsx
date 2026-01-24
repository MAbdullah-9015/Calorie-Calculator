import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Water Intake Calculator: How Much Water Should You Drink?',
  description: 'Learn how much water you should drink daily for weight loss and health, with factors that affect your hydration needs.',
  alternates: {
    canonical: 'https://www.caloriecalculator.uk/blog/water-intake-calculator-how-much-to-drink/',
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
              22 Dec 2025
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              6 min read
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Water Intake Calculator: How Much Water Should You Drink?
          </h1>
          <p className="text-xl text-emerald-100 max-w-3xl">
            Understand your hydration needs and how water supports weight loss.
          </p>
        </div>
      </section>

      <article className="py-12 md:py-16">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto prose">
            <p>
              You have probably heard you should drink 8 glasses of water a day. But where does this 
              number come from, and is it right for everyone? The truth is more nuanced, and your 
              actual water needs depend on several factors.
            </p>

            <h2>NHS Guidelines</h2>
            <p>
              The NHS recommends drinking 6-8 glasses of fluid per day (about 1.5-2 litres). This 
              includes water, lower-fat milk, and sugar-free drinks including tea and coffee. 
              However, this is a general guideline, not a precise prescription.
            </p>

            <h2>How to Calculate Your Water Needs</h2>

            <h3>Basic Formula</h3>
            <p>
              A common approach is:
            </p>
            <p>
              <strong>Body weight (kg) × 30-35ml = daily water intake (ml)</strong>
            </p>
            <p>
              For example, a 70kg person: 70 × 33ml = 2,310ml (about 2.3 litres)
            </p>

            <h3>Factors That Increase Needs</h3>
            <ul>
              <li><strong>Exercise:</strong> Add 500-1000ml for each hour of exercise</li>
              <li><strong>Hot weather:</strong> Increase intake in summer</li>
              <li><strong>High protein diet:</strong> Protein metabolism requires more water</li>
              <li><strong>Caffeine and alcohol:</strong> Both have diuretic effects</li>
              <li><strong>Altitude:</strong> Higher altitudes increase water loss</li>
              <li><strong>Illness:</strong> Fever, vomiting, and diarrhoea increase needs</li>
            </ul>

            <h3>Sample Water Intake by Body Weight</h3>
            <table>
              <thead>
                <tr>
                  <th>Body Weight</th>
                  <th>Sedentary</th>
                  <th>Active</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>55kg</td>
                  <td>1.8L</td>
                  <td>2.3L</td>
                </tr>
                <tr>
                  <td>70kg</td>
                  <td>2.3L</td>
                  <td>2.8L</td>
                </tr>
                <tr>
                  <td>85kg</td>
                  <td>2.8L</td>
                  <td>3.3L</td>
                </tr>
                <tr>
                  <td>100kg</td>
                  <td>3.3L</td>
                  <td>3.8L</td>
                </tr>
              </tbody>
            </table>

            <h2>Water and Weight Loss</h2>

            <h3>Appetite Control</h3>
            <p>
              Thirst is often mistaken for hunger. Drinking water before meals can reduce appetite 
              and calorie intake. Studies show drinking 500ml water before meals can lead to 
              greater weight loss.
            </p>

            <h3>Metabolism Boost</h3>
            <p>
              Drinking cold water may temporarily boost metabolism as your body works to warm it. 
              The effect is modest but real, about 24-30 extra calories per 500ml of cold water.
            </p>

            <h3>Zero Calorie</h3>
            <p>
              Replacing sugary drinks with water eliminates empty calories. Swapping one can of 
              Coke for water saves 139 calories. Do that daily and lose nearly a stone in a year.
            </p>

            <h3>Reduces Water Retention</h3>
            <p>
              Counterintuitively, drinking more water can reduce water retention. When dehydrated, 
              your body holds onto water. Proper hydration signals it is safe to release excess.
            </p>

            <h2>Signs of Dehydration</h2>
            <ul>
              <li>Dark yellow urine</li>
              <li>Feeling thirsty (already mild dehydration)</li>
              <li>Headaches</li>
              <li>Fatigue and low energy</li>
              <li>Dizziness</li>
              <li>Dry mouth and lips</li>
              <li>Reduced concentration</li>
            </ul>

            <h2>The Urine Test</h2>
            <p>
              The easiest way to check hydration: look at your urine.
            </p>
            <ul>
              <li><strong>Pale straw colour:</strong> Well hydrated</li>
              <li><strong>Dark yellow:</strong> Need more water</li>
              <li><strong>Very dark or brown:</strong> Significantly dehydrated</li>
            </ul>
            <p>
              First morning urine is typically darker and not a good indicator.
            </p>

            <h2>Tips for Drinking More Water</h2>

            <h3>Make It Easy</h3>
            <ul>
              <li>Keep a water bottle at your desk</li>
              <li>Set phone reminders</li>
              <li>Drink a glass with each meal</li>
              <li>Have water by your bed</li>
            </ul>

            <h3>Make It Tasty</h3>
            <ul>
              <li>Add lemon, lime, or cucumber slices</li>
              <li>Try sugar-free squash</li>
              <li>Drink herbal teas</li>
              <li>Use sparkling water for variety</li>
            </ul>

            <h3>Track Your Intake</h3>
            <ul>
              <li>Use a marked water bottle</li>
              <li>Apps like WaterMinder or Plant Nanny</li>
              <li>Simple tally on paper</li>
            </ul>

            <h2>Can You Drink Too Much Water?</h2>
            <p>
              Yes, though it is rare. Hyponatremia (water intoxication) occurs when you drink so 
              much that sodium levels become dangerously diluted. This is mainly a concern for 
              endurance athletes who drink excessive amounts during events.
            </p>
            <p>
              For most people, the kidneys can handle up to about 1 litre per hour. Do not force 
              yourself to drink excessive amounts.
            </p>

            <h2>What About Other Drinks?</h2>

            <h3>Tea and Coffee</h3>
            <p>
              Despite caffeine being a mild diuretic, tea and coffee still contribute to hydration. 
              The NHS counts them towards your daily fluid intake.
            </p>

            <h3>Diet Drinks</h3>
            <p>
              Sugar-free drinks count towards hydration but water remains the best choice. Some 
              research suggests artificial sweeteners may affect gut bacteria.
            </p>

            <h3>Fruit Juice and Smoothies</h3>
            <p>
              These hydrate but contain significant calories and sugars. The NHS recommends 
              limiting to 150ml daily and counting it as one of your 5-a-day.
            </p>

            <h3>Alcohol</h3>
            <p>
              Alcohol is a diuretic and does not count towards hydration. Drink extra water 
              when consuming alcohol.
            </p>

            <h2>The Bottom Line</h2>
            <p>
              Most adults in the UK should aim for 1.5-2.5 litres of fluid daily, adjusting for 
              activity level and conditions. Let your thirst guide you, check your urine colour, 
              and make water your primary beverage. Proper hydration supports weight loss, energy 
              levels, and overall health.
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
