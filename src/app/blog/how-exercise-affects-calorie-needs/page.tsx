import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'How Exercise Affects Your Daily Calorie Needs',
  description: 'Understand the relationship between physical activity and calorie requirements for optimal weight management.',
  alternates: {
    canonical: 'https://www.caloriecalculator.uk/blog/how-exercise-affects-calorie-needs/',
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
              16 Dec 2025
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              6 min read
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
            How Exercise Affects Your Daily Calorie Needs
          </h1>
          <p className="text-xl text-emerald-100 max-w-3xl">
            Understand the relationship between physical activity and calorie requirements for optimal weight management.
          </p>
        </div>
      </section>

      <article className="py-12 md:py-16">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto prose">
            <p>
              Exercise plays a crucial role in determining how many calories you need each day. Understanding 
              this relationship helps you fuel your workouts appropriately while still achieving your weight 
              goals.
            </p>

            <h2>How Exercise Burns Calories</h2>
            <p>
              When you exercise, your body burns calories in several ways:
            </p>
            <ul>
              <li><strong>During exercise:</strong> Direct energy expenditure from physical activity</li>
              <li><strong>EPOC:</strong> Excess Post-Exercise Oxygen Consumption - the afterburn effect</li>
              <li><strong>Increased metabolism:</strong> Regular exercise can slightly raise your resting metabolic rate</li>
              <li><strong>NEAT increase:</strong> More active people tend to move more throughout the day</li>
            </ul>

            <h2>Calories Burned by Activity Type</h2>
            <p>
              These estimates are for a 70kg person per hour:
            </p>

            <h3>Cardio Activities</h3>
            <ul>
              <li>Walking (3 mph): 200-250 kcal</li>
              <li>Brisk walking (4 mph): 300-350 kcal</li>
              <li>Running (6 mph): 600-700 kcal</li>
              <li>Cycling (moderate): 400-500 kcal</li>
              <li>Swimming (moderate): 400-500 kcal</li>
              <li>Rowing machine: 400-600 kcal</li>
              <li>HIIT class: 400-600 kcal</li>
              <li>Spinning class: 500-700 kcal</li>
            </ul>

            <h3>Strength Training</h3>
            <ul>
              <li>Weight lifting (moderate): 200-300 kcal</li>
              <li>Circuit training: 300-400 kcal</li>
              <li>Bodyweight exercises: 250-350 kcal</li>
            </ul>

            <h3>Other Activities</h3>
            <ul>
              <li>Yoga: 150-250 kcal</li>
              <li>Pilates: 200-300 kcal</li>
              <li>Dancing: 300-500 kcal</li>
              <li>Football: 500-700 kcal</li>
              <li>Tennis: 400-600 kcal</li>
              <li>Gardening: 200-400 kcal</li>
            </ul>

            <h2>Activity Levels Explained</h2>
            <p>
              Calorie calculators use activity multipliers to estimate your Total Daily Energy Expenditure:
            </p>
            <ul>
              <li><strong>Sedentary (1.2):</strong> Desk job, little to no exercise</li>
              <li><strong>Lightly active (1.375):</strong> Light exercise 1-3 days per week</li>
              <li><strong>Moderately active (1.55):</strong> Moderate exercise 3-5 days per week</li>
              <li><strong>Very active (1.725):</strong> Hard exercise 6-7 days per week</li>
              <li><strong>Extremely active (1.9):</strong> Very hard exercise plus physical job</li>
            </ul>

            <h2>Should You Eat Back Exercise Calories?</h2>
            <p>
              This is one of the most debated topics in weight loss. Here is a balanced approach:
            </p>

            <h3>Arguments For Eating Back Calories</h3>
            <ul>
              <li>Prevents excessive calorie deficit</li>
              <li>Maintains energy for workouts</li>
              <li>Supports muscle recovery</li>
              <li>Prevents metabolic slowdown</li>
            </ul>

            <h3>Arguments Against</h3>
            <ul>
              <li>Calorie burn estimates are often inaccurate</li>
              <li>Exercise trackers tend to overestimate</li>
              <li>Can slow weight loss progress</li>
            </ul>

            <h3>The Balanced Approach</h3>
            <p>
              Eat back about 50% of exercise calories. This accounts for overestimation while still providing 
              adequate fuel. For example, if your tracker says you burned 400 calories, eat back 200.
            </p>

            <h2>Fuelling Different Workouts</h2>

            <h3>For Weight Loss</h3>
            <ul>
              <li>Maintain a moderate calorie deficit</li>
              <li>Prioritise protein to preserve muscle</li>
              <li>Fuel intense workouts appropriately</li>
              <li>Do not starve yourself before exercise</li>
            </ul>

            <h3>For Muscle Building</h3>
            <ul>
              <li>Eat at maintenance or slight surplus</li>
              <li>Higher protein intake (1.6-2.2g per kg)</li>
              <li>Carbs around workouts for energy</li>
              <li>Allow recovery time</li>
            </ul>

            <h3>For Endurance</h3>
            <ul>
              <li>Higher carbohydrate needs</li>
              <li>Fuel before and during long sessions</li>
              <li>Post-workout nutrition is critical</li>
              <li>May need significantly more calories</li>
            </ul>

            <h2>The Afterburn Effect (EPOC)</h2>
            <p>
              After exercise, your body continues burning calories at an elevated rate. This is highest after:
            </p>
            <ul>
              <li>High-intensity interval training (HIIT)</li>
              <li>Heavy strength training</li>
              <li>Long-duration cardio</li>
            </ul>
            <p>
              EPOC can add 50-200 extra calories over the hours following intense exercise, though this is 
              often overestimated by fitness marketing.
            </p>

            <h2>Common Mistakes</h2>
            <ul>
              <li><strong>Overestimating burn:</strong> Fitness trackers can overestimate by 20-50%</li>
              <li><strong>Reward eating:</strong> Thinking I earned this leads to overeating</li>
              <li><strong>Ignoring NEAT:</strong> Daily movement matters as much as workouts</li>
              <li><strong>Under-fuelling:</strong> Too few calories impairs performance and recovery</li>
              <li><strong>Only counting gym time:</strong> An active lifestyle burns more than an hour at the gym</li>
            </ul>

            <h2>Practical Tips</h2>
            <ul>
              <li>Use conservative estimates for exercise calories</li>
              <li>Focus on consistent daily activity, not just workouts</li>
              <li>Listen to your hunger signals</li>
              <li>Adjust intake based on performance and results</li>
              <li>Consider your overall weekly average, not daily perfection</li>
            </ul>

            <h2>The Bottom Line</h2>
            <p>
              Exercise increases your calorie needs, but the exact amount is difficult to measure precisely. 
              Use activity multipliers as a starting point, be conservative with exercise calorie estimates, 
              and adjust based on your results over time.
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
