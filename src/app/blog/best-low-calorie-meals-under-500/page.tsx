import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Best Low Calorie Meals Under 500 Calories UK',
  description: 'Discover delicious and satisfying meal ideas under 500 calories using ingredients from UK supermarkets. Perfect for weight loss.',
  alternates: {
    canonical: 'https://www.caloriecalculator.uk/blog/best-low-calorie-meals-under-500/',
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
              3 Jan 2026
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              6 min read
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Best Low Calorie Meals Under 500 Calories UK
          </h1>
          <p className="text-xl text-emerald-100 max-w-3xl">
            Delicious and satisfying meal ideas that keep you under 500 calories, using ingredients from UK supermarkets.
          </p>
        </div>
      </section>

      <article className="py-12 md:py-16">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto prose">
            <p>
              Eating well on a calorie budget does not mean sacrificing taste or satisfaction. These meal ideas 
              are all under 500 calories, making them perfect for weight loss while still being filling and 
              nutritious. All ingredients are readily available in UK supermarkets.
            </p>

            <h2>Breakfast Options (Under 500 Calories)</h2>
            
            <h3>Avocado and Poached Eggs on Toast (380 kcal)</h3>
            <p>
              A classic that is both satisfying and nutritious:
            </p>
            <ul>
              <li>1 slice wholemeal toast (95 kcal)</li>
              <li>Half an avocado (120 kcal)</li>
              <li>2 poached eggs (140 kcal)</li>
              <li>Cherry tomatoes and black pepper (25 kcal)</li>
            </ul>

            <h3>Greek Yogurt Parfait (320 kcal)</h3>
            <p>
              Quick to prepare and packed with protein:
            </p>
            <ul>
              <li>200g fat-free Greek yogurt (100 kcal)</li>
              <li>30g granola (130 kcal)</li>
              <li>100g mixed berries (40 kcal)</li>
              <li>Drizzle of honey (50 kcal)</li>
            </ul>

            <h3>Smoked Salmon and Scrambled Eggs (350 kcal)</h3>
            <ul>
              <li>2 scrambled eggs with splash of milk (180 kcal)</li>
              <li>60g smoked salmon (120 kcal)</li>
              <li>Handful of rocket (5 kcal)</li>
              <li>1 Ryvita cracker (35 kcal)</li>
            </ul>

            <h2>Lunch Ideas (Under 500 Calories)</h2>

            <h3>Chicken Caesar Salad (450 kcal)</h3>
            <p>
              A lighter version of the classic:
            </p>
            <ul>
              <li>120g grilled chicken breast (200 kcal)</li>
              <li>Large romaine lettuce (20 kcal)</li>
              <li>2 tbsp light Caesar dressing (80 kcal)</li>
              <li>15g Parmesan shavings (60 kcal)</li>
              <li>30g croutons (90 kcal)</li>
            </ul>

            <h3>Tuna Nicoise Salad (420 kcal)</h3>
            <ul>
              <li>1 tin tuna in spring water (100 kcal)</li>
              <li>2 boiled eggs (140 kcal)</li>
              <li>100g new potatoes (80 kcal)</li>
              <li>Mixed salad leaves and green beans (30 kcal)</li>
              <li>Light vinaigrette (70 kcal)</li>
            </ul>

            <h3>Vegetable Soup with Crusty Roll (380 kcal)</h3>
            <ul>
              <li>400g fresh vegetable soup (180 kcal)</li>
              <li>1 small wholemeal roll (150 kcal)</li>
              <li>5g butter (35 kcal)</li>
              <li>Side salad with lemon juice (15 kcal)</li>
            </ul>

            <h2>Dinner Recipes (Under 500 Calories)</h2>

            <h3>Grilled Salmon with Vegetables (480 kcal)</h3>
            <p>
              Rich in omega-3 and incredibly satisfying:
            </p>
            <ul>
              <li>150g salmon fillet (280 kcal)</li>
              <li>200g roasted Mediterranean vegetables (100 kcal)</li>
              <li>100g new potatoes (80 kcal)</li>
              <li>Lemon and herbs (20 kcal)</li>
            </ul>

            <h3>Chicken Stir-Fry with Noodles (450 kcal)</h3>
            <ul>
              <li>120g chicken breast (200 kcal)</li>
              <li>150g egg noodles (cooked) (130 kcal)</li>
              <li>200g mixed stir-fry vegetables (60 kcal)</li>
              <li>2 tbsp low-sodium soy sauce (20 kcal)</li>
              <li>1 tsp sesame oil (40 kcal)</li>
            </ul>

            <h3>Turkey Mince Bolognese with Courgetti (380 kcal)</h3>
            <p>
              A lighter alternative to traditional pasta:
            </p>
            <ul>
              <li>150g lean turkey mince (180 kcal)</li>
              <li>200g spiralised courgette (40 kcal)</li>
              <li>100g passata (30 kcal)</li>
              <li>Onion, garlic, herbs (30 kcal)</li>
              <li>15g Parmesan (60 kcal)</li>
              <li>1 tsp olive oil (40 kcal)</li>
            </ul>

            <h3>Prawn and Vegetable Curry (420 kcal)</h3>
            <ul>
              <li>150g king prawns (90 kcal)</li>
              <li>200g mixed curry vegetables (80 kcal)</li>
              <li>100ml light coconut milk (80 kcal)</li>
              <li>Curry paste and spices (30 kcal)</li>
              <li>100g cauliflower rice (25 kcal)</li>
              <li>Fresh coriander (5 kcal)</li>
            </ul>

            <h2>Snacks Under 150 Calories</h2>
            <p>
              Keep these on hand for between-meal hunger:
            </p>
            <ul>
              <li>Apple with 1 tbsp almond butter (140 kcal)</li>
              <li>2 Ryvita with cottage cheese (120 kcal)</li>
              <li>Small handful of almonds (23g, 140 kcal)</li>
              <li>Carrot sticks with 2 tbsp hummus (100 kcal)</li>
              <li>100g fat-free Greek yogurt with berries (80 kcal)</li>
            </ul>

            <h2>Tips for Low-Calorie Cooking</h2>
            <ul>
              <li><strong>Use cooking spray:</strong> Instead of pouring oil, use 1-calorie cooking spray</li>
              <li><strong>Bulk up with vegetables:</strong> Add extra veg to stretch meals further</li>
              <li><strong>Choose lean proteins:</strong> Chicken breast, turkey mince, and white fish are lower in calories</li>
              <li><strong>Watch your sauces:</strong> Many sauces are calorie-dense; opt for tomato-based over creamy</li>
              <li><strong>Season generously:</strong> Herbs and spices add flavour without calories</li>
            </ul>

            <h2>Shopping Tips</h2>
            <p>
              Look for these lower-calorie swaps in UK supermarkets:
            </p>
            <ul>
              <li>Light mayonnaise instead of regular (saves about 50 kcal per tablespoon)</li>
              <li>Reduced-fat cheese (saves about 30% calories)</li>
              <li>Cauliflower rice instead of regular rice (saves about 150 kcal per portion)</li>
              <li>Courgetti or vegetable noodles instead of pasta</li>
              <li>Low-calorie bread options (many UK brands offer 50-60 kcal slices)</li>
            </ul>

            <h2>Meal Planning for Success</h2>
            <p>
              Planning your meals in advance helps you stay on track. Try preparing ingredients at the weekend 
              so weeknight cooking is quick and easy. Batch cooking soups and stews can save time and ensure 
              you always have healthy options available.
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
