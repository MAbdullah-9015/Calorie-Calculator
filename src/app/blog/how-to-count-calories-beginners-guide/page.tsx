import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Calendar, Clock, Calculator } from 'lucide-react'

export const metadata: Metadata = {
  title: 'How to Count Calories: A Beginners Guide for UK Adults',
  description: 'Learn how to count calories effectively with this comprehensive UK guide. Understand food labels, portion sizes, and tracking methods.',
  alternates: {
    canonical: 'https://www.caloriecalculator.uk/blog/how-to-count-calories-beginners-guide/',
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
              4 Jan 2026
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              7 min read
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
            How to Count Calories: A Beginners Guide for UK Adults
          </h1>
          <p className="text-xl text-emerald-100 max-w-3xl">
            Everything you need to know about calorie counting, from understanding food labels to mastering portion sizes.
          </p>
        </div>
      </section>

      <article className="py-12 md:py-16">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto prose">
            <p>
              Calorie counting is one of the most effective methods for managing your weight, whether you want to lose, 
              gain, or maintain. This comprehensive guide will teach you everything you need to know about counting 
              calories as a UK adult, using familiar foods and measurements.
            </p>

            <h2>What Are Calories?</h2>
            <p>
              A calorie is simply a unit of energy. When we talk about calories in food, we are technically referring 
              to kilocalories (kcal). Your body needs this energy to function - from breathing and thinking to walking 
              and exercising.
            </p>
            <p>
              The NHS recommends that adult women consume around 2,000 kcal per day, while adult men should aim for 
              around 2,500 kcal. However, these are general guidelines - your actual needs depend on your age, height, 
              weight, and activity level.
            </p>

            <h2>Understanding UK Food Labels</h2>
            <p>
              UK food labels use a traffic light system that makes it easy to see at a glance whether a food is high, 
              medium, or low in calories, fat, saturated fat, sugars, and salt:
            </p>
            <ul>
              <li><strong>Red:</strong> High - eat these foods less often or in small amounts</li>
              <li><strong>Amber:</strong> Medium - okay most of the time</li>
              <li><strong>Green:</strong> Low - the healthier choice</li>
            </ul>
            <p>
              When reading labels, always check the portion size. Some products show calories per 100g while others 
              show per serving - make sure you are comparing like with like.
            </p>

            <h2>Getting Started with Calorie Counting</h2>
            <h3>Step 1: Calculate Your Daily Needs</h3>
            <p>
              Before you start counting, you need to know your target. Use a calorie calculator to find your Total 
              Daily Energy Expenditure (TDEE). This tells you how many calories you burn each day including all 
              activities.
            </p>
            <ul>
              <li>To lose weight: eat 500-600 fewer calories than your TDEE</li>
              <li>To maintain weight: eat roughly the same as your TDEE</li>
              <li>To gain weight: eat 250-500 more calories than your TDEE</li>
            </ul>

            <h3>Step 2: Choose a Tracking Method</h3>
            <p>
              There are several ways to track your calorie intake:
            </p>
            <ul>
              <li><strong>Smartphone apps:</strong> MyFitnessPal, Nutracheck, and Lose It are popular choices with extensive UK food databases</li>
              <li><strong>Food diaries:</strong> Writing down what you eat in a notebook</li>
              <li><strong>Spreadsheets:</strong> Creating your own digital log</li>
            </ul>

            <h3>Step 3: Weigh and Measure Your Food</h3>
            <p>
              Accurate tracking requires accurate portions. Invest in:
            </p>
            <ul>
              <li>Digital kitchen scales (essential for accuracy)</li>
              <li>Measuring cups and spoons</li>
              <li>A food diary or app</li>
            </ul>

            <h2>Common UK Foods and Their Calories</h2>
            <p>
              Here are some everyday UK foods and their approximate calorie contents:
            </p>
            <ul>
              <li>Slice of white bread: 95 kcal</li>
              <li>Medium banana: 90 kcal</li>
              <li>Chicken breast (100g): 165 kcal</li>
              <li>Full English breakfast: 800-1200 kcal</li>
              <li>Fish and chips: 800-1000 kcal</li>
              <li>Cup of tea with milk: 20 kcal</li>
              <li>Pint of lager: 180-230 kcal</li>
              <li>Glass of wine (175ml): 130-160 kcal</li>
            </ul>

            <h2>Tips for Successful Calorie Counting</h2>
            <h3>1. Track Everything</h3>
            <p>
              Include cooking oils, sauces, drinks, and those biscuits you grab with your tea. These hidden 
              calories add up quickly.
            </p>

            <h3>2. Plan Your Meals</h3>
            <p>
              Planning ahead makes it easier to stay within your calorie budget and ensures you have healthy 
              options available.
            </p>

            <h3>3. Do Not Skip Meals</h3>
            <p>
              Skipping meals often leads to overeating later. Spread your calories throughout the day to 
              maintain energy levels.
            </p>

            <h3>4. Allow for Flexibility</h3>
            <p>
              If you know you have a special occasion coming up, save some calories during the week. This 
              approach is sustainable long-term.
            </p>

            <h3>5. Focus on Food Quality</h3>
            <p>
              While calories matter for weight, nutrition matters for health. Prioritise whole foods, fruits, 
              vegetables, and lean proteins over highly processed options.
            </p>

            <h2>Common Mistakes to Avoid</h2>
            <ul>
              <li><strong>Underestimating portions:</strong> Most people underestimate how much they eat by 20-50%</li>
              <li><strong>Forgetting liquid calories:</strong> Drinks can contain significant calories</li>
              <li><strong>Not accounting for cooking methods:</strong> Frying adds more calories than grilling</li>
              <li><strong>Being too restrictive:</strong> Very low calorie diets are hard to sustain</li>
            </ul>

            <h2>When to Seek Professional Help</h2>
            <p>
              Consider speaking to your GP or a registered dietitian if:
            </p>
            <ul>
              <li>You have a medical condition that affects your diet</li>
              <li>You are struggling with disordered eating patterns</li>
              <li>You are not seeing results despite consistent tracking</li>
              <li>You feel overwhelmed or anxious about calorie counting</li>
            </ul>

            <h2>The Bottom Line</h2>
            <p>
              Calorie counting is a powerful tool for weight management when done correctly. Start by calculating 
              your needs, choose a tracking method that works for you, and be consistent. Remember, it is about 
              progress, not perfection.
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
