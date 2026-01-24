import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Vegetarian Weight Loss Meal Plan UK: 7-Day Guide',
  description: 'A complete 7-day vegetarian meal plan for weight loss with UK-specific ingredients and shopping lists.',
  alternates: {
    canonical: 'https://www.caloriecalculator.uk/blog/vegetarian-weight-loss-meal-plan-uk/',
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
              12 min read
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Vegetarian Weight Loss Meal Plan UK: 7-Day Guide
          </h1>
          <p className="text-xl text-emerald-100 max-w-3xl">
            A complete week of delicious vegetarian meals designed for sustainable weight loss.
          </p>
        </div>
      </section>

      <article className="py-12 md:py-16">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto prose">
            <p>
              Losing weight on a vegetarian diet is absolutely achievable. In fact, research suggests 
              vegetarians often have lower body weights than meat-eaters. This 7-day meal plan provides 
              approximately 1,500 calories daily with plenty of protein and fibre to keep you satisfied.
            </p>

            <h2>Vegetarian Weight Loss Tips</h2>
            <ul>
              <li><strong>Prioritise protein:</strong> Include eggs, dairy, legumes, or tofu at every meal</li>
              <li><strong>Avoid the carb trap:</strong> Many vegetarian options are carb-heavy</li>
              <li><strong>Watch cheese portions:</strong> High in calories despite being protein-rich</li>
              <li><strong>Choose whole grains:</strong> More filling than refined versions</li>
              <li><strong>Fill up on vegetables:</strong> Low calorie, high volume foods</li>
            </ul>

            <h2>Day 1</h2>

            <h3>Breakfast (350 kcal)</h3>
            <p>
              <strong>Greek Yoghurt Parfait</strong><br />
              200g fat-free Greek yoghurt, 30g granola, 80g mixed berries, 1 tbsp honey
            </p>

            <h3>Lunch (400 kcal)</h3>
            <p>
              <strong>Lentil Soup with Crusty Bread</strong><br />
              300ml homemade or shop-bought lentil soup, 1 small wholemeal roll, side salad with balsamic
            </p>

            <h3>Dinner (550 kcal)</h3>
            <p>
              <strong>Vegetable Stir-Fry with Tofu</strong><br />
              150g firm tofu, mixed vegetables (peppers, broccoli, mangetout), 2 tbsp soy sauce, 
              150g cooked brown rice
            </p>

            <h3>Snacks (200 kcal)</h3>
            <p>
              Apple with 1 tbsp almond butter, 10 almonds
            </p>

            <h2>Day 2</h2>

            <h3>Breakfast (300 kcal)</h3>
            <p>
              <strong>Scrambled Eggs on Toast</strong><br />
              2 eggs scrambled with a splash of milk, 1 slice wholemeal toast, grilled tomatoes
            </p>

            <h3>Lunch (450 kcal)</h3>
            <p>
              <strong>Halloumi Salad</strong><br />
              60g grilled halloumi, mixed leaves, cucumber, cherry tomatoes, chickpeas, 
              lemon and olive oil dressing
            </p>

            <h3>Dinner (500 kcal)</h3>
            <p>
              <strong>Vegetable Curry</strong><br />
              Cauliflower, chickpea and spinach curry with 150g basmati rice, homemade with 
              light coconut milk
            </p>

            <h3>Snacks (250 kcal)</h3>
            <p>
              Protein yoghurt pot, carrot sticks with 2 tbsp hummus
            </p>

            <h2>Day 3</h2>

            <h3>Breakfast (350 kcal)</h3>
            <p>
              <strong>Overnight Oats</strong><br />
              50g oats, 150ml unsweetened almond milk, 1 tbsp chia seeds, 100g berries, 
              1 tbsp maple syrup
            </p>

            <h3>Lunch (400 kcal)</h3>
            <p>
              <strong>Egg Mayo Sandwich</strong><br />
              2 slices wholemeal bread, 2 eggs mashed with light mayo, lettuce, crisps replaced 
              with vegetable crisps
            </p>

            <h3>Dinner (500 kcal)</h3>
            <p>
              <strong>Stuffed Peppers</strong><br />
              2 bell peppers stuffed with quinoa, black beans, sweetcorn, and cheese. 
              Baked until tender.
            </p>

            <h3>Snacks (250 kcal)</h3>
            <p>
              2 oatcakes with cottage cheese, small banana
            </p>

            <h2>Day 4</h2>

            <h3>Breakfast (320 kcal)</h3>
            <p>
              <strong>Avocado Toast</strong><br />
              1 slice sourdough, half an avocado mashed, 1 poached egg, chilli flakes
            </p>

            <h3>Lunch (420 kcal)</h3>
            <p>
              <strong>Mediterranean Mezze Plate</strong><br />
              3 tbsp hummus, 2 falafel, pitta bread, olives, cucumber, tomato, feta crumbles
            </p>

            <h3>Dinner (510 kcal)</h3>
            <p>
              <strong>Mushroom Risotto</strong><br />
              Arborio rice cooked with vegetable stock, mixed mushrooms, parmesan, white wine
            </p>

            <h3>Snacks (250 kcal)</h3>
            <p>
              Apple, 20g cheddar cheese, rice cakes
            </p>

            <h2>Day 5</h2>

            <h3>Breakfast (300 kcal)</h3>
            <p>
              <strong>Smoothie Bowl</strong><br />
              Frozen banana and berries blended with almond milk, topped with granola and seeds
            </p>

            <h3>Lunch (450 kcal)</h3>
            <p>
              <strong>Jacket Potato with Beans</strong><br />
              Medium baked potato, reduced sugar baked beans, small portion of grated cheese, 
              side salad
            </p>

            <h3>Dinner (500 kcal)</h3>
            <p>
              <strong>Veggie Fajitas</strong><br />
              Peppers and onions with Quorn chicken pieces, 2 small flour tortillas, salsa, 
              guacamole, sour cream
            </p>

            <h3>Snacks (250 kcal)</h3>
            <p>
              Greek yoghurt with berries, handful of cashews
            </p>

            <h2>Day 6</h2>

            <h3>Breakfast (350 kcal)</h3>
            <p>
              <strong>Veggie Full English</strong><br />
              2 vegetarian sausages, 1 egg, grilled tomato, mushrooms, baked beans (small portion)
            </p>

            <h3>Lunch (380 kcal)</h3>
            <p>
              <strong>Caprese Salad with Bread</strong><br />
              Fresh mozzarella, tomatoes, basil, balsamic glaze, 1 slice ciabatta
            </p>

            <h3>Dinner (520 kcal)</h3>
            <p>
              <strong>Paneer Tikka Masala</strong><br />
              Paneer in tomato-based curry sauce, 150g pilau rice, small portion
            </p>

            <h3>Snacks (250 kcal)</h3>
            <p>
              Protein bar, orange
            </p>

            <h2>Day 7</h2>

            <h3>Breakfast (320 kcal)</h3>
            <p>
              <strong>Pancakes</strong><br />
              2 small wholemeal pancakes, 100g berries, drizzle of maple syrup
            </p>

            <h3>Lunch (450 kcal)</h3>
            <p>
              <strong>Veggie Burger</strong><br />
              Homemade or shop-bought veggie patty in wholemeal bun, salad, sweet potato wedges 
              (small portion)
            </p>

            <h3>Dinner (480 kcal)</h3>
            <p>
              <strong>Pasta Primavera</strong><br />
              75g wholewheat pasta, roasted vegetables, light tomato sauce, parmesan
            </p>

            <h3>Snacks (250 kcal)</h3>
            <p>
              Hummus with vegetables, small handful of dried fruit and nuts
            </p>

            <h2>Shopping List</h2>

            <h3>Protein Sources</h3>
            <ul>
              <li>Eggs (1 dozen)</li>
              <li>Firm tofu (1 block)</li>
              <li>Halloumi (1 pack)</li>
              <li>Paneer (1 pack)</li>
              <li>Fat-free Greek yoghurt (500g)</li>
              <li>Quorn chicken pieces</li>
              <li>Vegetarian sausages</li>
            </ul>

            <h3>Dairy</h3>
            <ul>
              <li>Cheddar cheese</li>
              <li>Feta cheese</li>
              <li>Mozzarella</li>
              <li>Parmesan</li>
              <li>Cottage cheese</li>
              <li>Light sour cream</li>
            </ul>

            <h3>Carbohydrates</h3>
            <ul>
              <li>Wholemeal bread</li>
              <li>Brown rice</li>
              <li>Basmati rice</li>
              <li>Wholewheat pasta</li>
              <li>Oats</li>
              <li>Quinoa</li>
              <li>Flour tortillas</li>
            </ul>

            <h3>Vegetables</h3>
            <ul>
              <li>Bell peppers</li>
              <li>Broccoli</li>
              <li>Mushrooms</li>
              <li>Spinach</li>
              <li>Tomatoes</li>
              <li>Cucumber</li>
              <li>Cauliflower</li>
              <li>Onions</li>
            </ul>

            <h2>Tips for Success</h2>
            <ul>
              <li>Meal prep lunches on Sunday</li>
              <li>Keep protein snacks ready</li>
              <li>Batch cook soups and curries</li>
              <li>Adjust portions based on your calorie needs</li>
              <li>Drink plenty of water throughout the day</li>
            </ul>

            <h2>The Bottom Line</h2>
            <p>
              This vegetarian meal plan proves you can lose weight while enjoying delicious, 
              satisfying meals. Focus on protein at every meal, fill up on vegetables, and 
              adjust portion sizes to match your personal calorie targets from our calculator.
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
