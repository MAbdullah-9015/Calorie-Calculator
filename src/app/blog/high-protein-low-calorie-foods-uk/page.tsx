import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'High Protein Low Calorie Foods UK: Complete Guide',
  description: 'Discover the best high protein, low calorie foods available in UK supermarkets for weight loss and muscle building.',
  alternates: {
    canonical: 'https://www.caloriecalculator.uk/blog/high-protein-low-calorie-foods-uk/',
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
              14 Dec 2025
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              9 min read
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
            High Protein Low Calorie Foods UK: Complete Guide
          </h1>
          <p className="text-xl text-emerald-100 max-w-3xl">
            The best protein sources for weight loss, all available in UK supermarkets.
          </p>
        </div>
      </section>

      <article className="py-12 md:py-16">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto prose">
            <p>
              Getting enough protein while keeping calories low is essential for successful weight loss. 
              Protein keeps you full, preserves muscle mass, and has the highest thermic effect of any 
              macronutrient, meaning your body burns more calories digesting it.
            </p>

            <h2>Why Protein Matters for Weight Loss</h2>
            <ul>
              <li><strong>Satiety:</strong> Protein is the most filling macronutrient</li>
              <li><strong>Muscle preservation:</strong> Prevents muscle loss during a calorie deficit</li>
              <li><strong>Thermic effect:</strong> Burns 20-30% of calories during digestion</li>
              <li><strong>Blood sugar control:</strong> Helps stabilise energy levels</li>
            </ul>
            <p>
              Aim for 1.6-2.2g of protein per kg of bodyweight when losing weight, or at minimum 
              0.8g per kg for general health.
            </p>

            <h2>Best High Protein, Low Calorie Foods</h2>

            <h3>Lean Meats</h3>

            <h4>Chicken Breast (Skinless)</h4>
            <ul>
              <li>Calories: 165 per 100g</li>
              <li>Protein: 31g per 100g</li>
              <li>Best buy: Aldi or Lidl fresh chicken breast</li>
            </ul>

            <h4>Turkey Breast</h4>
            <ul>
              <li>Calories: 135 per 100g</li>
              <li>Protein: 30g per 100g</li>
              <li>Even leaner than chicken, great for mince dishes</li>
            </ul>

            <h4>Lean Beef Mince (5% Fat)</h4>
            <ul>
              <li>Calories: 137 per 100g</li>
              <li>Protein: 21g per 100g</li>
              <li>Look for extra lean at Tesco or Sainsburys</li>
            </ul>

            <h4>Pork Tenderloin</h4>
            <ul>
              <li>Calories: 143 per 100g</li>
              <li>Protein: 26g per 100g</li>
              <li>Often overlooked but very lean</li>
            </ul>

            <h3>Fish and Seafood</h3>

            <h4>Cod</h4>
            <ul>
              <li>Calories: 82 per 100g</li>
              <li>Protein: 18g per 100g</li>
              <li>Very low calorie, versatile white fish</li>
            </ul>

            <h4>Prawns</h4>
            <ul>
              <li>Calories: 99 per 100g</li>
              <li>Protein: 24g per 100g</li>
              <li>Frozen prawns are budget-friendly</li>
            </ul>

            <h4>Tuna (in Brine or Spring Water)</h4>
            <ul>
              <li>Calories: 99 per 100g</li>
              <li>Protein: 23g per 100g</li>
              <li>Convenient tinned option, limit to 2-3 cans weekly</li>
            </ul>

            <h4>Salmon</h4>
            <ul>
              <li>Calories: 208 per 100g</li>
              <li>Protein: 20g per 100g</li>
              <li>Higher calories but excellent omega-3s</li>
            </ul>

            <h4>Haddock</h4>
            <ul>
              <li>Calories: 90 per 100g</li>
              <li>Protein: 21g per 100g</li>
              <li>Another excellent white fish option</li>
            </ul>

            <h3>Dairy and Eggs</h3>

            <h4>Fat-Free Greek Yoghurt</h4>
            <ul>
              <li>Calories: 57 per 100g</li>
              <li>Protein: 10g per 100g</li>
              <li>Fage Total 0% or supermarket own brands</li>
            </ul>

            <h4>Skyr</h4>
            <ul>
              <li>Calories: 63 per 100g</li>
              <li>Protein: 11g per 100g</li>
              <li>Arla Skyr widely available</li>
            </ul>

            <h4>Cottage Cheese</h4>
            <ul>
              <li>Calories: 98 per 100g</li>
              <li>Protein: 11g per 100g</li>
              <li>Low-fat versions available at all supermarkets</li>
            </ul>

            <h4>Eggs</h4>
            <ul>
              <li>Calories: 155 per 100g (about 78 per large egg)</li>
              <li>Protein: 13g per 100g (6g per egg)</li>
              <li>Complete protein source with all essential amino acids</li>
            </ul>

            <h4>Egg Whites</h4>
            <ul>
              <li>Calories: 52 per 100g</li>
              <li>Protein: 11g per 100g</li>
              <li>Two Little Hens liquid egg whites at Tesco</li>
            </ul>

            <h4>Quark</h4>
            <ul>
              <li>Calories: 68 per 100g</li>
              <li>Protein: 14g per 100g</li>
              <li>German-style fresh cheese, very high protein</li>
            </ul>

            <h3>Plant-Based Options</h3>

            <h4>Tofu (Firm)</h4>
            <ul>
              <li>Calories: 76 per 100g</li>
              <li>Protein: 8g per 100g</li>
              <li>Cauldron brand widely available</li>
            </ul>

            <h4>Tempeh</h4>
            <ul>
              <li>Calories: 193 per 100g</li>
              <li>Protein: 19g per 100g</li>
              <li>Fermented soy, higher protein than tofu</li>
            </ul>

            <h4>Edamame Beans</h4>
            <ul>
              <li>Calories: 122 per 100g</li>
              <li>Protein: 11g per 100g</li>
              <li>Frozen bags at most supermarkets</li>
            </ul>

            <h4>Lentils (Cooked)</h4>
            <ul>
              <li>Calories: 116 per 100g</li>
              <li>Protein: 9g per 100g</li>
              <li>Good fibre content too</li>
            </ul>

            <h4>Seitan</h4>
            <ul>
              <li>Calories: 118 per 100g</li>
              <li>Protein: 25g per 100g</li>
              <li>Made from wheat gluten, very high protein</li>
            </ul>

            <h3>Convenience Options</h3>

            <h4>Deli Sliced Turkey/Chicken</h4>
            <ul>
              <li>Calories: 90-110 per 100g</li>
              <li>Protein: 18-22g per 100g</li>
              <li>Quick sandwich or snack protein</li>
            </ul>

            <h4>Protein Yoghurts</h4>
            <ul>
              <li>Various brands: Arla Protein, Danio, YoPro</li>
              <li>Typically 15-20g protein per pot</li>
              <li>Check sugar content varies widely</li>
            </ul>

            <h4>High Protein Ready Meals</h4>
            <ul>
              <li>Muscle Food range</li>
              <li>M&S Count on Us</li>
              <li>Check labels, quality varies</li>
            </ul>

            <h2>Budget-Friendly Protein Sources</h2>
            <p>
              Protein does not have to be expensive. Best value options:
            </p>
            <ul>
              <li><strong>Eggs:</strong> About 1 pound for 10-15, roughly 6p per 6g protein</li>
              <li><strong>Frozen chicken:</strong> Cheaper than fresh, same protein</li>
              <li><strong>Tinned fish:</strong> Tuna, sardines, mackerel</li>
              <li><strong>Cottage cheese:</strong> Often on offer</li>
              <li><strong>Quark:</strong> Excellent value at Aldi/Lidl</li>
              <li><strong>Beans and lentils:</strong> Cheapest protein per gram</li>
              <li><strong>Milk:</strong> 1 litre provides 35g protein</li>
            </ul>

            <h2>High Protein Meal Ideas</h2>

            <h3>Breakfast (30g+ protein)</h3>
            <ul>
              <li>3 egg omelette with cottage cheese</li>
              <li>Greek yoghurt with protein powder</li>
              <li>Scrambled eggs with smoked salmon</li>
            </ul>

            <h3>Lunch (30g+ protein)</h3>
            <ul>
              <li>Chicken salad with quinoa</li>
              <li>Tuna mayo sandwich (light mayo)</li>
              <li>Turkey and avocado wrap</li>
            </ul>

            <h3>Dinner (40g+ protein)</h3>
            <ul>
              <li>Grilled chicken breast with vegetables</li>
              <li>Cod fillet with sweet potato</li>
              <li>Lean beef stir-fry with rice</li>
            </ul>

            <h2>The Bottom Line</h2>
            <p>
              Prioritising high protein, low calorie foods makes weight loss easier by keeping you full 
              and preserving muscle. UK supermarkets offer excellent options at all price points. Focus 
              on lean meats, fish, dairy, and legumes to hit your protein targets without excess calories.
            </p>
          </div>
        </div>
      </article>

      <section className="py-12 bg-gray-50">
        <div className="container-custom text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Calculate Your Daily Calorie & Protein Needs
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
