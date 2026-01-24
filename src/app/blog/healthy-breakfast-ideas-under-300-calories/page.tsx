import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Healthy Breakfast Ideas Under 300 Calories UK',
  description: 'Start your day right with these delicious, nutritious breakfast options under 300 calories available in UK supermarkets.',
  alternates: {
    canonical: 'https://www.caloriecalculator.uk/blog/healthy-breakfast-ideas-under-300-calories/',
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
              5 min read
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Healthy Breakfast Ideas Under 300 Calories UK
          </h1>
          <p className="text-xl text-emerald-100 max-w-3xl">
            Start your day right with delicious, nutritious breakfast options that will not break your calorie budget.
          </p>
        </div>
      </section>

      <article className="py-12 md:py-16">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto prose">
            <p>
              A healthy breakfast sets the tone for your day, providing energy and helping control hunger until 
              lunch. These breakfast ideas are all under 300 calories, making them perfect for weight loss while 
              still being satisfying and nutritious.
            </p>

            <h2>Egg-Based Breakfasts</h2>

            <h3>Scrambled Eggs on Toast (280 kcal)</h3>
            <ul>
              <li>2 medium eggs, scrambled with a splash of skimmed milk (160 kcal)</li>
              <li>1 slice wholemeal toast (95 kcal)</li>
              <li>Cherry tomatoes (15 kcal)</li>
              <li>Black pepper and herbs (10 kcal)</li>
            </ul>

            <h3>Veggie Omelette (250 kcal)</h3>
            <ul>
              <li>2 medium eggs (140 kcal)</li>
              <li>Mushrooms, peppers, spinach (30 kcal)</li>
              <li>15g reduced-fat cheese (40 kcal)</li>
              <li>Cooking spray (10 kcal)</li>
              <li>Fresh herbs (10 kcal)</li>
            </ul>

            <h3>Poached Eggs with Avocado (290 kcal)</h3>
            <ul>
              <li>2 poached eggs (140 kcal)</li>
              <li>Quarter avocado (80 kcal)</li>
              <li>1 Ryvita cracker (35 kcal)</li>
              <li>Lemon juice and chilli flakes (5 kcal)</li>
              <li>Rocket leaves (10 kcal)</li>
            </ul>

            <h2>Yogurt and Fruit Options</h2>

            <h3>Greek Yogurt Bowl (270 kcal)</h3>
            <ul>
              <li>150g fat-free Greek yogurt (85 kcal)</li>
              <li>100g mixed berries (40 kcal)</li>
              <li>20g granola (85 kcal)</li>
              <li>1 tsp honey (20 kcal)</li>
              <li>Cinnamon (5 kcal)</li>
            </ul>

            <h3>Overnight Oats (295 kcal)</h3>
            <ul>
              <li>40g rolled oats (150 kcal)</li>
              <li>100ml skimmed milk (35 kcal)</li>
              <li>50g fat-free yogurt (30 kcal)</li>
              <li>Half a sliced banana (45 kcal)</li>
              <li>1 tbsp chia seeds (35 kcal)</li>
            </ul>
            <p>
              Mix ingredients the night before and refrigerate. Ready to eat in the morning with no cooking required.
            </p>

            <h3>Cottage Cheese and Fruit (230 kcal)</h3>
            <ul>
              <li>150g low-fat cottage cheese (120 kcal)</li>
              <li>100g pineapple chunks (50 kcal)</li>
              <li>1 tbsp mixed seeds (40 kcal)</li>
              <li>Mint leaves (5 kcal)</li>
            </ul>

            <h2>Toast and Toppings</h2>

            <h3>Peanut Butter and Banana Toast (280 kcal)</h3>
            <ul>
              <li>1 slice wholemeal toast (95 kcal)</li>
              <li>1 tbsp peanut butter (95 kcal)</li>
              <li>Half a sliced banana (45 kcal)</li>
              <li>Drizzle of honey (25 kcal)</li>
              <li>Cinnamon (5 kcal)</li>
            </ul>

            <h3>Smoked Salmon Toast (260 kcal)</h3>
            <ul>
              <li>1 slice rye bread (80 kcal)</li>
              <li>50g smoked salmon (100 kcal)</li>
              <li>2 tbsp light cream cheese (60 kcal)</li>
              <li>Capers and dill (10 kcal)</li>
              <li>Lemon juice (5 kcal)</li>
            </ul>

            <h3>Mashed Avocado Toast (250 kcal)</h3>
            <ul>
              <li>1 slice sourdough (90 kcal)</li>
              <li>Half an avocado, mashed (120 kcal)</li>
              <li>Cherry tomatoes (20 kcal)</li>
              <li>Chilli flakes and lime (10 kcal)</li>
              <li>Salt and pepper (5 kcal)</li>
            </ul>

            <h2>Quick Grab-and-Go Options</h2>

            <h3>Protein Shake (200 kcal)</h3>
            <ul>
              <li>1 scoop protein powder (120 kcal)</li>
              <li>200ml skimmed milk (70 kcal)</li>
              <li>Ice cubes (0 kcal)</li>
              <li>Instant coffee for mocha flavour (5 kcal)</li>
            </ul>

            <h3>Fruit and Nut Pot (240 kcal)</h3>
            <ul>
              <li>100g fat-free yogurt (60 kcal)</li>
              <li>Small apple, diced (50 kcal)</li>
              <li>15g almonds (90 kcal)</li>
              <li>Cinnamon (5 kcal)</li>
            </ul>

            <h3>Breakfast Wrap (290 kcal)</h3>
            <ul>
              <li>1 small wholemeal wrap (90 kcal)</li>
              <li>1 scrambled egg (80 kcal)</li>
              <li>30g reduced-fat cheese (80 kcal)</li>
              <li>Sliced tomato and spinach (20 kcal)</li>
              <li>Hot sauce (5 kcal)</li>
            </ul>

            <h2>Porridge Variations</h2>

            <h3>Apple Cinnamon Porridge (280 kcal)</h3>
            <ul>
              <li>40g rolled oats (150 kcal)</li>
              <li>200ml water (0 kcal)</li>
              <li>1 small grated apple (50 kcal)</li>
              <li>1 tsp honey (20 kcal)</li>
              <li>Cinnamon and nutmeg (5 kcal)</li>
            </ul>

            <h3>Banana and Almond Porridge (295 kcal)</h3>
            <ul>
              <li>40g rolled oats (150 kcal)</li>
              <li>150ml skimmed milk (50 kcal)</li>
              <li>Half a mashed banana (45 kcal)</li>
              <li>10g flaked almonds (60 kcal)</li>
            </ul>

            <h2>Tips for a Filling Low-Calorie Breakfast</h2>
            <ul>
              <li><strong>Include protein:</strong> Eggs, yogurt, or cheese keep you fuller longer</li>
              <li><strong>Add fibre:</strong> Whole grains and fruit aid satiety</li>
              <li><strong>Do not skip it:</strong> Breakfast helps control hunger throughout the day</li>
              <li><strong>Prep ahead:</strong> Overnight oats and egg muffins save morning time</li>
              <li><strong>Stay hydrated:</strong> Start your day with a glass of water</li>
            </ul>

            <h2>UK Supermarket Picks</h2>
            <p>
              Look for these helpful products:
            </p>
            <ul>
              <li>Warburtons Thin Bagels (150 kcal each)</li>
              <li>Aldi/Lidl protein yogurts (under 100 kcal)</li>
              <li>Tesco Finest Smoked Salmon</li>
              <li>Sainsburys Be Good to Yourself range</li>
              <li>Morrisons Eat Smart porridge pots</li>
            </ul>

            <h2>The Bottom Line</h2>
            <p>
              Eating a healthy breakfast under 300 calories is absolutely achievable with a bit of planning. 
              Focus on protein and fibre to stay satisfied until lunch, and prepare what you can the night 
              before for stress-free mornings.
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
