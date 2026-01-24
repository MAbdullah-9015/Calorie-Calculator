import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Healthy Lunch Ideas for Work UK: Quick and Easy',
  description: 'Packable, delicious lunch ideas perfect for the office that keep calories in check and energy levels high.',
  alternates: {
    canonical: 'https://www.caloriecalculator.uk/blog/healthy-lunch-ideas-for-work-uk/',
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
              10 Dec 2025
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              5 min read
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Healthy Lunch Ideas for Work UK: Quick and Easy
          </h1>
          <p className="text-xl text-emerald-100 max-w-3xl">
            Packable, delicious lunch ideas perfect for the office that keep calories in check.
          </p>
        </div>
      </section>

      <article className="py-12 md:py-16">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto prose">
            <p>
              Bringing lunch to work saves money and helps you stay on track with your health goals. These 
              ideas are easy to prepare, transport well, and will keep you energised through the afternoon.
            </p>

            <h2>Mason Jar Salads (350-450 kcal)</h2>
            <p>
              Layer ingredients from wet to dry to keep everything fresh:
            </p>

            <h3>Greek Chicken Salad</h3>
            <ul>
              <li>Bottom: 2 tbsp Greek dressing</li>
              <li>Cucumber, tomatoes, red onion</li>
              <li>100g cooked chicken</li>
              <li>30g feta cheese</li>
              <li>Top: Mixed leaves, olives</li>
            </ul>

            <h3>Tuna Nicoise Jar</h3>
            <ul>
              <li>Bottom: Light vinaigrette</li>
              <li>Green beans, cherry tomatoes</li>
              <li>New potatoes (quartered)</li>
              <li>1 tin tuna in spring water</li>
              <li>Top: Mixed leaves, boiled egg</li>
            </ul>

            <h2>Wrap Ideas (400-500 kcal)</h2>

            <h3>Chicken Caesar Wrap</h3>
            <ul>
              <li>1 large wholemeal wrap (180 kcal)</li>
              <li>100g sliced chicken breast (165 kcal)</li>
              <li>Romaine lettuce (10 kcal)</li>
              <li>2 tbsp light Caesar dressing (80 kcal)</li>
              <li>15g Parmesan shavings (60 kcal)</li>
            </ul>

            <h3>Hummus and Veggie Wrap</h3>
            <ul>
              <li>1 large wholemeal wrap (180 kcal)</li>
              <li>3 tbsp hummus (90 kcal)</li>
              <li>Grated carrot, cucumber, peppers (40 kcal)</li>
              <li>Baby spinach (10 kcal)</li>
              <li>30g light feta (60 kcal)</li>
            </ul>

            <h2>Soup and Bread Combos (350-450 kcal)</h2>
            <p>
              Make a batch on Sunday and portion into containers:
            </p>

            <h3>Minestrone Soup</h3>
            <ul>
              <li>400g homemade minestrone (200 kcal)</li>
              <li>1 small wholemeal roll (150 kcal)</li>
              <li>Light butter portion (35 kcal)</li>
            </ul>

            <h3>Butternut Squash Soup</h3>
            <ul>
              <li>400g butternut squash soup (180 kcal)</li>
              <li>2 oatcakes (90 kcal)</li>
              <li>30g reduced-fat cheese (80 kcal)</li>
            </ul>

            <h2>Rice and Grain Bowls (450-550 kcal)</h2>

            <h3>Teriyaki Salmon Bowl</h3>
            <ul>
              <li>100g brown rice (cooked, 110 kcal)</li>
              <li>100g salmon (180 kcal)</li>
              <li>Edamame, carrot, cucumber (60 kcal)</li>
              <li>2 tbsp light teriyaki sauce (40 kcal)</li>
              <li>Sesame seeds (15 kcal)</li>
            </ul>

            <h3>Mexican Chicken Bowl</h3>
            <ul>
              <li>100g brown rice (cooked, 110 kcal)</li>
              <li>100g spiced chicken (165 kcal)</li>
              <li>Black beans (50 kcal)</li>
              <li>Sweetcorn, tomatoes, peppers (50 kcal)</li>
              <li>2 tbsp salsa (20 kcal)</li>
              <li>Lime juice and coriander (5 kcal)</li>
            </ul>

            <h2>Sandwich Ideas (400-500 kcal)</h2>

            <h3>Tuna and Sweetcorn</h3>
            <ul>
              <li>2 slices low-calorie bread (110 kcal)</li>
              <li>1 tin tuna in spring water (100 kcal)</li>
              <li>2 tbsp light mayo (60 kcal)</li>
              <li>Sweetcorn (30 kcal)</li>
              <li>Lettuce and cucumber (10 kcal)</li>
            </ul>

            <h3>Turkey and Avocado</h3>
            <ul>
              <li>2 slices wholemeal bread (190 kcal)</li>
              <li>60g turkey slices (70 kcal)</li>
              <li>Quarter avocado (80 kcal)</li>
              <li>Tomato and rocket (15 kcal)</li>
              <li>Mustard (5 kcal)</li>
            </ul>

            <h2>Protein Boxes (350-400 kcal)</h2>
            <p>
              No cooking required - just assemble:
            </p>
            <ul>
              <li>2 boiled eggs (140 kcal)</li>
              <li>50g ham or turkey (50 kcal)</li>
              <li>Cherry tomatoes and cucumber (30 kcal)</li>
              <li>2 Ryvita crackers (70 kcal)</li>
              <li>Laughing Cow Light triangle (25 kcal)</li>
              <li>Small apple (50 kcal)</li>
            </ul>

            <h2>Tips for Office Lunches</h2>
            <ul>
              <li><strong>Prep on Sunday:</strong> Make 4-5 lunches at once</li>
              <li><strong>Invest in good containers:</strong> Leak-proof and microwave-safe</li>
              <li><strong>Keep dressings separate:</strong> Add just before eating</li>
              <li><strong>Use insulated bags:</strong> Keep food fresh until lunch</li>
              <li><strong>Stock office snacks:</strong> Healthy options for emergencies</li>
              <li><strong>Eat away from desk:</strong> Mindful eating aids satisfaction</li>
            </ul>

            <h2>Avoiding the Meal Deal Trap</h2>
            <p>
              The average supermarket meal deal contains 700-1000 calories. Compare:
            </p>
            <ul>
              <li>Meal deal sandwich, crisps, drink: 800-1000 kcal</li>
              <li>Homemade lunch: 400-500 kcal</li>
            </ul>
            <p>
              Bringing lunch saves around 400 calories per day - nearly a pound of weight loss per week!
            </p>

            <h2>The Bottom Line</h2>
            <p>
              Preparing healthy work lunches takes minimal effort once you establish a routine. Batch cook 
              on weekends, invest in good containers, and enjoy satisfying meals that support your goals.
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
