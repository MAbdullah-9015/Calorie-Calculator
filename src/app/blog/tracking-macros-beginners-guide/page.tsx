import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Tracking Macros: A Beginners Guide to IIFYM',
  description: 'Learn how to track macros (protein, carbs, fat) for weight loss. Complete beginners guide to flexible dieting and IIFYM.',
  alternates: {
    canonical: 'https://www.caloriecalculator.uk/blog/tracking-macros-beginners-guide/',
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
              28 Dec 2025
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              9 min read
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Tracking Macros: A Beginners Guide to IIFYM
          </h1>
          <p className="text-xl text-emerald-100 max-w-3xl">
            Master flexible dieting by understanding and tracking your macronutrients.
          </p>
        </div>
      </section>

      <article className="py-12 md:py-16">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto prose">
            <p>
              You have probably heard the phrase if it fits your macros (IIFYM). But what are macros, 
              and why should you care about them? Macro tracking is a flexible approach to nutrition 
              that can transform your results while allowing you to eat foods you enjoy.
            </p>

            <h2>What Are Macros?</h2>
            <p>
              Macronutrients, or macros, are the three main nutrients that provide calories:
            </p>
            <ul>
              <li><strong>Protein:</strong> 4 calories per gram</li>
              <li><strong>Carbohydrates:</strong> 4 calories per gram</li>
              <li><strong>Fat:</strong> 9 calories per gram</li>
            </ul>
            <p>
              Alcohol is technically a fourth macro at 7 calories per gram, though it provides no 
              nutritional benefit.
            </p>

            <h2>Why Track Macros Instead of Just Calories?</h2>
            <p>
              Two diets with identical calories can produce very different results depending on macro 
              distribution:
            </p>
            <ul>
              <li><strong>Body composition:</strong> Higher protein preserves muscle during weight loss</li>
              <li><strong>Satiety:</strong> Protein and fat keep you fuller than carbs alone</li>
              <li><strong>Energy:</strong> Balanced macros provide steady energy</li>
              <li><strong>Performance:</strong> Athletes need specific macro ratios for their sport</li>
              <li><strong>Flexibility:</strong> No foods are off-limits if they fit your macros</li>
            </ul>

            <h2>How to Calculate Your Macros</h2>

            <h3>Step 1: Calculate Your Calories</h3>
            <p>
              Use our calorie calculator to find your TDEE and create an appropriate deficit for 
              weight loss (typically 300-500 calories below TDEE).
            </p>

            <h3>Step 2: Set Protein</h3>
            <p>
              Protein is the most important macro. Recommendations:
            </p>
            <ul>
              <li><strong>General health:</strong> 0.8g per kg bodyweight</li>
              <li><strong>Weight loss:</strong> 1.6-2.0g per kg bodyweight</li>
              <li><strong>Building muscle:</strong> 1.8-2.2g per kg bodyweight</li>
            </ul>
            <p>
              Example: 75kg person losing weight = 120-150g protein daily (480-600 calories)
            </p>

            <h3>Step 3: Set Fat</h3>
            <p>
              Fat is essential for hormones, brain function, and nutrient absorption:
            </p>
            <ul>
              <li>Minimum: 0.5g per kg bodyweight</li>
              <li>Recommended: 0.8-1.2g per kg bodyweight</li>
            </ul>
            <p>
              Example: 75kg person = 60-90g fat daily (540-810 calories)
            </p>

            <h3>Step 4: Fill the Rest with Carbs</h3>
            <p>
              Remaining calories come from carbohydrates:
            </p>
            <p>
              Example for 1,800 calorie target:
            </p>
            <ul>
              <li>Protein: 140g = 560 calories</li>
              <li>Fat: 70g = 630 calories</li>
              <li>Remaining: 1,800 - 560 - 630 = 610 calories</li>
              <li>Carbs: 610 ÷ 4 = 152g</li>
            </ul>

            <h2>Sample Macro Splits</h2>

            <h3>For Weight Loss</h3>
            <table>
              <thead>
                <tr>
                  <th>Calories</th>
                  <th>Protein</th>
                  <th>Fat</th>
                  <th>Carbs</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1,500</td>
                  <td>130g</td>
                  <td>50g</td>
                  <td>130g</td>
                </tr>
                <tr>
                  <td>1,800</td>
                  <td>150g</td>
                  <td>60g</td>
                  <td>165g</td>
                </tr>
                <tr>
                  <td>2,000</td>
                  <td>160g</td>
                  <td>65g</td>
                  <td>195g</td>
                </tr>
              </tbody>
            </table>

            <h3>For Maintenance</h3>
            <table>
              <thead>
                <tr>
                  <th>Calories</th>
                  <th>Protein</th>
                  <th>Fat</th>
                  <th>Carbs</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>2,000</td>
                  <td>130g</td>
                  <td>70g</td>
                  <td>220g</td>
                </tr>
                <tr>
                  <td>2,500</td>
                  <td>150g</td>
                  <td>85g</td>
                  <td>290g</td>
                </tr>
              </tbody>
            </table>

            <h2>How to Track Macros</h2>

            <h3>Use an App</h3>
            <p>
              Apps make tracking simple:
            </p>
            <ul>
              <li><strong>MyFitnessPal:</strong> Largest food database, free version available</li>
              <li><strong>Cronometer:</strong> More accurate, good for micronutrients</li>
              <li><strong>MacroFactor:</strong> Adaptive algorithm, premium but excellent</li>
              <li><strong>Nutracheck:</strong> UK-focused database</li>
            </ul>

            <h3>Weigh Your Food</h3>
            <p>
              A digital food scale (under 15 pounds) is essential for accuracy. Eyeballing portions 
              leads to significant underestimation, often 30-50% or more.
            </p>

            <h3>Log Before or During Eating</h3>
            <p>
              Do not wait until the end of the day. Log as you prepare or eat to ensure accuracy 
              and make adjustments throughout the day.
            </p>

            <h3>Plan Ahead</h3>
            <p>
              Pre-log your meals the night before or morning of. This helps you hit targets and 
              see what room you have for treats.
            </p>

            <h2>Tips for Hitting Your Macros</h2>

            <h3>Prioritise Protein</h3>
            <p>
              Protein is typically the hardest macro to hit. Plan protein at every meal:
            </p>
            <ul>
              <li>Greek yoghurt at breakfast</li>
              <li>Chicken or fish at lunch</li>
              <li>Protein with dinner</li>
              <li>High-protein snacks</li>
            </ul>

            <h3>Use Lean Protein Sources</h3>
            <p>
              Lean sources help hit protein without excessive fat:
            </p>
            <ul>
              <li>Chicken breast</li>
              <li>White fish</li>
              <li>Fat-free Greek yoghurt</li>
              <li>Egg whites</li>
              <li>Protein powder</li>
            </ul>

            <h3>Build Balanced Meals</h3>
            <p>
              Each meal should contain:
            </p>
            <ul>
              <li>Protein source</li>
              <li>Vegetables (volume, fibre)</li>
              <li>Carbohydrate source</li>
              <li>Small amount of fat</li>
            </ul>

            <h3>Allow Flexibility</h3>
            <p>
              You do not need to hit macros exactly. Within 5-10g of each target is fine. 
              Consistency over perfection.
            </p>

            <h2>Common Mistakes</h2>

            <h3>Not Weighing Food</h3>
            <p>
              A tablespoon of peanut butter can easily be 2 tablespoons if you are not measuring.
            </p>

            <h3>Forgetting Cooking Oils</h3>
            <p>
              Oil used in cooking adds significant calories. 1 tablespoon of olive oil is 120 calories.
            </p>

            <h3>Ignoring Sauces and Dressings</h3>
            <p>
              These add up quickly. Log everything that goes on your food.
            </p>

            <h3>Being Too Restrictive</h3>
            <p>
              The point of macro tracking is flexibility. Include foods you enjoy that fit your targets.
            </p>

            <h2>IIFYM: The Flexible Approach</h2>
            <p>
              If It Fits Your Macros means no food is forbidden if it fits your daily targets. You 
              can have chocolate, pizza, or ice cream, you just need to account for it and balance 
              with nutritious foods.
            </p>
            <p>
              That said, 80% of your diet should come from whole, nutrient-dense foods. The 20% 
              flexibility makes the diet sustainable.
            </p>

            <h2>When to Stop Tracking</h2>
            <p>
              Macro tracking is a skill-building tool, not a lifelong requirement. After several 
              months, many people develop intuitive understanding of portions and can maintain 
              their physique without daily tracking. You can always return to tracking during 
              specific phases.
            </p>

            <h2>The Bottom Line</h2>
            <p>
              Tracking macros gives you control over your nutrition without eliminating foods you 
              love. Start by calculating your needs, download a tracking app, get a food scale, and 
              commit to logging consistently for at least 2-3 weeks. The learning curve is worth 
              the results.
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
