import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Protein Calculator: How Much Protein Do You Need Daily?',
  description: 'Calculate your daily protein requirements based on your goals, activity level, and body composition. UK-focused guide.',
  alternates: {
    canonical: 'https://www.caloriecalculator.uk/blog/protein-calculator-how-much-do-you-need/',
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
              2 Jan 2026
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              5 min read
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Protein Calculator: How Much Protein Do You Need Daily?
          </h1>
          <p className="text-xl text-emerald-100 max-w-3xl">
            Calculate your daily protein requirements based on your goals, activity level, and body composition.
          </p>
        </div>
      </section>

      <article className="py-12 md:py-16">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto prose">
            <p>
              Protein is essential for building and repairing muscles, supporting immune function, and maintaining 
              healthy skin, hair, and nails. But how much do you actually need? This guide will help you calculate 
              your optimal protein intake based on your individual circumstances.
            </p>

            <h2>The Basics of Protein Requirements</h2>
            <p>
              The Reference Nutrient Intake (RNI) for protein in the UK is 0.75g per kilogram of body weight per 
              day for adults. This is the minimum amount needed to meet the nutritional needs of most people. 
              However, your actual needs may be higher depending on your lifestyle and goals.
            </p>

            <h2>Quick Protein Calculator</h2>
            <p>
              Here is a simple way to estimate your daily protein needs:
            </p>
            <ul>
              <li><strong>Sedentary adult:</strong> 0.8g per kg body weight</li>
              <li><strong>Recreationally active:</strong> 1.0-1.2g per kg body weight</li>
              <li><strong>Endurance athlete:</strong> 1.2-1.4g per kg body weight</li>
              <li><strong>Strength training:</strong> 1.6-2.2g per kg body weight</li>
              <li><strong>Weight loss with exercise:</strong> 1.6-2.4g per kg body weight</li>
            </ul>

            <h3>Example Calculations</h3>
            <p>
              For a 70kg adult:
            </p>
            <ul>
              <li>Sedentary: 70 × 0.8 = 56g protein daily</li>
              <li>Active gym-goer: 70 × 1.6 = 112g protein daily</li>
              <li>Serious strength training: 70 × 2.0 = 140g protein daily</li>
            </ul>

            <h2>Protein Needs by Goal</h2>
            
            <h3>For Weight Loss</h3>
            <p>
              When losing weight, adequate protein helps preserve muscle mass. Research suggests aiming for 
              1.6-2.4g per kg of body weight during a calorie deficit. Higher protein intake also increases 
              satiety, helping you feel fuller for longer.
            </p>

            <h3>For Muscle Building</h3>
            <p>
              Building muscle requires a positive protein balance. Studies show that 1.6-2.2g per kg of body 
              weight is optimal for most people looking to build muscle. Beyond this amount shows diminishing 
              returns for most individuals.
            </p>

            <h3>For Older Adults</h3>
            <p>
              Adults over 65 have higher protein needs due to decreased muscle protein synthesis. Aim for at 
              least 1.0-1.2g per kg body weight, spread throughout the day.
            </p>

            <h2>High-Protein Foods in the UK</h2>
            <p>
              Here are some excellent protein sources available in UK supermarkets:
            </p>

            <h3>Animal Sources</h3>
            <ul>
              <li>Chicken breast (100g): 31g protein</li>
              <li>Turkey breast (100g): 30g protein</li>
              <li>Lean beef mince (100g): 21g protein</li>
              <li>Salmon fillet (100g): 20g protein</li>
              <li>Eggs (1 large): 6g protein</li>
              <li>Greek yogurt (100g): 10g protein</li>
              <li>Cottage cheese (100g): 11g protein</li>
              <li>Cheddar cheese (30g): 7g protein</li>
            </ul>

            <h3>Plant Sources</h3>
            <ul>
              <li>Tofu (100g): 8g protein</li>
              <li>Tempeh (100g): 19g protein</li>
              <li>Lentils cooked (100g): 9g protein</li>
              <li>Chickpeas cooked (100g): 7g protein</li>
              <li>Quinoa cooked (100g): 4g protein</li>
              <li>Edamame (100g): 11g protein</li>
              <li>Peanut butter (32g): 8g protein</li>
            </ul>

            <h2>Timing Your Protein Intake</h2>
            <p>
              Research suggests spreading protein intake throughout the day is more effective than consuming 
              it all at once. Aim for 20-40g of protein per meal, depending on your total daily target.
            </p>
            <ul>
              <li><strong>Breakfast:</strong> Include eggs, Greek yogurt, or protein-enriched foods</li>
              <li><strong>Lunch:</strong> Add lean meat, fish, or legumes to your meal</li>
              <li><strong>Dinner:</strong> Make protein the star of your plate</li>
              <li><strong>Snacks:</strong> Choose protein-rich options like nuts or cottage cheese</li>
            </ul>

            <h2>Protein Supplements</h2>
            <p>
              While whole foods should be your primary protein source, supplements can be convenient:
            </p>
            <ul>
              <li><strong>Whey protein:</strong> Fast-absorbing, ideal post-workout</li>
              <li><strong>Casein protein:</strong> Slow-releasing, good before bed</li>
              <li><strong>Plant protein:</strong> Pea, rice, or hemp for vegans</li>
            </ul>
            <p>
              Look for products with minimal added sugars and check they are from reputable UK brands or 
              suppliers with proper testing.
            </p>

            <h2>Signs You May Need More Protein</h2>
            <ul>
              <li>Slow recovery after exercise</li>
              <li>Loss of muscle mass</li>
              <li>Frequent hunger between meals</li>
              <li>Weak or brittle nails</li>
              <li>Hair thinning or loss</li>
              <li>Slow wound healing</li>
            </ul>

            <h2>Can You Eat Too Much Protein?</h2>
            <p>
              For healthy adults, high protein intake is generally safe. However, those with kidney disease 
              should consult their doctor about appropriate levels. Very high protein intake may not provide 
              additional benefits and could displace other nutritious foods from your diet.
            </p>

            <h2>The Bottom Line</h2>
            <p>
              Your protein needs depend on your weight, activity level, and goals. Most active adults benefit 
              from 1.2-2.0g per kg body weight daily. Focus on spreading intake throughout the day and choosing 
              quality protein sources for optimal health and body composition.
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
