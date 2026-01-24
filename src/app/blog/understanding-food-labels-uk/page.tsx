import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Understanding Food Labels UK: Traffic Light System Explained',
  description: 'Learn to decode UK food labels, understand the traffic light system, and make healthier choices at the supermarket.',
  alternates: {
    canonical: 'https://www.caloriecalculator.uk/blog/understanding-food-labels-uk/',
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
              20 Dec 2025
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              5 min read
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Understanding Food Labels UK: Traffic Light System Explained
          </h1>
          <p className="text-xl text-emerald-100 max-w-3xl">
            Learn to decode UK food labels and make healthier choices at the supermarket.
          </p>
        </div>
      </section>

      <article className="py-12 md:py-16">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto prose">
            <p>
              Understanding food labels is essential for making healthy choices, yet many people find them 
              confusing. This guide explains how to read UK food labels, including the traffic light system 
              used by most major supermarkets.
            </p>

            <h2>The UK Traffic Light System</h2>
            <p>
              The front-of-pack traffic light label shows at a glance whether a food is high, medium, or 
              low in fat, saturated fat, sugars, and salt:
            </p>
            <ul>
              <li><strong>Red:</strong> High - try to cut down and eat these less often</li>
              <li><strong>Amber:</strong> Medium - okay most of the time</li>
              <li><strong>Green:</strong> Low - a healthier choice</li>
            </ul>
            <p>
              The more greens, the healthier the choice. Products with all or mostly greens can be eaten 
              regularly, while those with several reds should be occasional treats.
            </p>

            <h2>Traffic Light Thresholds (Per 100g)</h2>
            
            <h3>Fat</h3>
            <ul>
              <li>Green (Low): 3g or less</li>
              <li>Amber (Medium): Between 3g and 17.5g</li>
              <li>Red (High): More than 17.5g</li>
            </ul>

            <h3>Saturated Fat</h3>
            <ul>
              <li>Green (Low): 1.5g or less</li>
              <li>Amber (Medium): Between 1.5g and 5g</li>
              <li>Red (High): More than 5g</li>
            </ul>

            <h3>Sugars</h3>
            <ul>
              <li>Green (Low): 5g or less</li>
              <li>Amber (Medium): Between 5g and 22.5g</li>
              <li>Red (High): More than 22.5g</li>
            </ul>

            <h3>Salt</h3>
            <ul>
              <li>Green (Low): 0.3g or less</li>
              <li>Amber (Medium): Between 0.3g and 1.5g</li>
              <li>Red (High): More than 1.5g</li>
            </ul>

            <h2>Reading the Back of Pack</h2>
            <p>
              The back label provides more detailed nutritional information. By law, it must show amounts 
              per 100g or 100ml, and may also show amounts per portion.
            </p>

            <h3>Energy (Calories)</h3>
            <p>
              Shown in both kilojoules (kJ) and kilocalories (kcal). Most people focus on kcal:
            </p>
            <ul>
              <li>Low energy: 40 kcal or less per 100g</li>
              <li>High energy: 400 kcal or more per 100g</li>
            </ul>

            <h3>Protein</h3>
            <p>
              Generally, higher protein is beneficial for satiety. Good sources contain 10g or more per 100g.
            </p>

            <h3>Carbohydrates</h3>
            <p>
              Shows total carbs and sugars separately. The difference gives you an idea of complex carbs 
              versus simple sugars.
            </p>

            <h3>Fibre</h3>
            <p>
              Aim for high-fibre foods:
            </p>
            <ul>
              <li>High fibre: 6g or more per 100g</li>
              <li>Source of fibre: 3g or more per 100g</li>
            </ul>

            <h2>Common Label Claims Explained</h2>
            
            <h3>Light or Lite</h3>
            <p>
              Must be at least 30% lower in at least one typical value (usually fat or calories) compared 
              to similar products.
            </p>

            <h3>Low Fat</h3>
            <p>
              Contains no more than 3g of fat per 100g for solids, or 1.5g per 100ml for liquids.
            </p>

            <h3>Fat Free</h3>
            <p>
              Contains no more than 0.5g of fat per 100g or 100ml.
            </p>

            <h3>Reduced Sugar</h3>
            <p>
              Contains at least 30% less sugar than a similar standard product.
            </p>

            <h3>No Added Sugar</h3>
            <p>
              No sugars added during processing, but may still contain naturally occurring sugars.
            </p>

            <h3>High Protein</h3>
            <p>
              At least 20% of the energy comes from protein.
            </p>

            <h2>Portion Size Pitfalls</h2>
            <p>
              Be careful with portion sizes shown on labels:
            </p>
            <ul>
              <li>Cereal portions are often smaller than what people actually eat</li>
              <li>Some drinks list nutrition for half a bottle</li>
              <li>Ready meals may list per portion when the pack contains two</li>
              <li>Always check if values are per 100g or per serving</li>
            </ul>

            <h2>Ingredients List</h2>
            <p>
              Ingredients are listed in descending order by weight. If sugar or fat appears near the top, 
              the product contains a lot of it. Look out for:
            </p>
            <ul>
              <li><strong>Hidden sugars:</strong> Glucose, fructose, syrup, honey, dextrose, maltose</li>
              <li><strong>Hidden salts:</strong> Sodium, monosodium glutamate, brine</li>
              <li><strong>Hidden fats:</strong> Vegetable oil, palm oil, hydrogenated fat</li>
            </ul>

            <h2>Reference Intakes (RI)</h2>
            <p>
              Labels often show percentage of Reference Intake. These are based on an average adult:
            </p>
            <ul>
              <li>Energy: 2,000 kcal</li>
              <li>Total fat: 70g</li>
              <li>Saturated fat: 20g</li>
              <li>Carbohydrate: 260g</li>
              <li>Sugars: 90g</li>
              <li>Protein: 50g</li>
              <li>Salt: 6g</li>
            </ul>
            <p>
              Your personal needs may differ based on age, sex, and activity level.
            </p>

            <h2>Tips for Healthier Shopping</h2>
            <ul>
              <li><strong>Compare similar products:</strong> Use labels to find healthier alternatives</li>
              <li><strong>Check per 100g values:</strong> Makes comparison easier</li>
              <li><strong>Look beyond marketing:</strong> Ignore front-of-pack claims and read the label</li>
              <li><strong>Choose more greens:</strong> Aim for products with mostly green traffic lights</li>
              <li><strong>Watch portions:</strong> Even healthy foods can be overeaten</li>
              <li><strong>Scan barcodes:</strong> Use apps to quickly check nutritional information</li>
            </ul>

            <h2>The Bottom Line</h2>
            <p>
              UK food labels provide valuable information once you know how to read them. Use the traffic 
              light system for quick decisions and the detailed nutrition panel for accurate calorie counting. 
              With practice, reading labels becomes second nature and helps you make healthier choices every 
              time you shop.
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
