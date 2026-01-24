import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Healthy Snacks Under 100 Calories UK: 30+ Ideas',
  description: 'Satisfy your cravings without derailing your diet with these delicious low-calorie snack options available in UK supermarkets.',
  alternates: {
    canonical: 'https://www.caloriecalculator.uk/blog/healthy-snacks-under-100-calories/',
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
              18 Dec 2025
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              5 min read
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Healthy Snacks Under 100 Calories UK: 30+ Ideas
          </h1>
          <p className="text-xl text-emerald-100 max-w-3xl">
            Satisfy your cravings without derailing your diet with these delicious low-calorie snack options.
          </p>
        </div>
      </section>

      <article className="py-12 md:py-16">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto prose">
            <p>
              Snacking does not have to sabotage your weight loss goals. These snacks are all under 100 
              calories, satisfying, and readily available in UK supermarkets. Keep them handy to avoid 
              reaching for higher-calorie alternatives when hunger strikes.
            </p>

            <h2>Fresh Fruit Snacks</h2>
            <ul>
              <li>Medium apple (52 kcal)</li>
              <li>Medium banana (90 kcal)</li>
              <li>2 small satsumas (50 kcal)</li>
              <li>150g strawberries (48 kcal)</li>
              <li>150g watermelon (45 kcal)</li>
              <li>Medium pear (60 kcal)</li>
              <li>150g grapes (90 kcal)</li>
              <li>1 medium peach (40 kcal)</li>
              <li>100g raspberries (32 kcal)</li>
              <li>100g blueberries (57 kcal)</li>
            </ul>

            <h2>Vegetable Snacks</h2>
            <ul>
              <li>Whole cucumber (16 kcal)</li>
              <li>10 cherry tomatoes (30 kcal)</li>
              <li>Large carrot (35 kcal)</li>
              <li>Celery sticks with 1 tbsp light cream cheese (55 kcal)</li>
              <li>Sugar snap peas (100g, 33 kcal)</li>
              <li>Pepper strips (1 whole pepper, 30 kcal)</li>
              <li>100g edamame pods (95 kcal)</li>
              <li>Radishes (100g, 16 kcal)</li>
            </ul>

            <h2>Dairy Snacks</h2>
            <ul>
              <li>Babybel Light cheese (42 kcal)</li>
              <li>100g fat-free Greek yogurt (57 kcal)</li>
              <li>Mini pot of cottage cheese (70 kcal)</li>
              <li>String cheese stick (80 kcal)</li>
              <li>Laughing Cow Light triangle (25 kcal)</li>
              <li>Muller Light yogurt (89 kcal)</li>
              <li>Skyr pot (100g, 63 kcal)</li>
            </ul>

            <h2>Protein Snacks</h2>
            <ul>
              <li>1 boiled egg (70 kcal)</li>
              <li>30g sliced turkey breast (35 kcal)</li>
              <li>30g chicken slices (40 kcal)</li>
              <li>2 slices of ham (50 kcal)</li>
              <li>50g prawns (50 kcal)</li>
              <li>30g smoked salmon (60 kcal)</li>
            </ul>

            <h2>Crunchy Snacks</h2>
            <ul>
              <li>2 Ryvita crackers with Marmite (80 kcal)</li>
              <li>3 rice cakes plain (90 kcal)</li>
              <li>20g plain popcorn (80 kcal)</li>
              <li>Snack a Jacks salt and vinegar (2 cakes, 52 kcal)</li>
              <li>Mini breadsticks (4 sticks, 60 kcal)</li>
              <li>15g Twiglets (55 kcal)</li>
            </ul>

            <h2>Sweet Treats Under 100 Calories</h2>
            <ul>
              <li>Jaffa Cake (2 cakes, 92 kcal)</li>
              <li>2 fingers KitKat (86 kcal)</li>
              <li>Fun size Milky Way (78 kcal)</li>
              <li>Curly Wurly (95 kcal)</li>
              <li>Mini Fudge bar (85 kcal)</li>
              <li>Freddo (95 kcal)</li>
              <li>Weight Watchers cake bar (70-90 kcal)</li>
              <li>Fibre One brownie (90 kcal)</li>
              <li>Hartleys 10 cal jelly pot (10 kcal)</li>
              <li>Sugar-free jelly (8 kcal per serving)</li>
            </ul>

            <h2>Dip Combinations</h2>
            <ul>
              <li>Carrot sticks with 2 tbsp salsa (50 kcal)</li>
              <li>Cucumber with 2 tbsp tzatziki (60 kcal)</li>
              <li>Celery with 1 tbsp peanut butter (95 kcal)</li>
              <li>Pepper strips with 2 tbsp hummus (90 kcal)</li>
              <li>Apple slices with 1 tbsp almond butter (95 kcal)</li>
            </ul>

            <h2>Hot Snacks</h2>
            <ul>
              <li>Cup of miso soup (35 kcal)</li>
              <li>Cup-a-Soup (70-100 kcal depending on flavour)</li>
              <li>1 Warburtons thin with Marmite (95 kcal)</li>
              <li>Microwave edamame (100g, 95 kcal)</li>
            </ul>

            <h2>Frozen Treats</h2>
            <ul>
              <li>Mini Milk ice lolly (30 kcal)</li>
              <li>Solero Exotic lolly (94 kcal)</li>
              <li>Frozen grapes (100g, 70 kcal)</li>
              <li>Del Monte fruit pot frozen (60 kcal)</li>
              <li>Halo Top mini pot (70-90 kcal)</li>
            </ul>

            <h2>Smart Snacking Tips</h2>
            <ul>
              <li><strong>Pre-portion:</strong> Put snacks in small containers to avoid overeating</li>
              <li><strong>Plan ahead:</strong> Keep healthy snacks visible and junk food out of sight</li>
              <li><strong>Include protein:</strong> Protein-rich snacks keep you fuller longer</li>
              <li><strong>Stay hydrated:</strong> Sometimes thirst is mistaken for hunger</li>
              <li><strong>Wait 10 minutes:</strong> Cravings often pass if you wait</li>
              <li><strong>Eat mindfully:</strong> Savour your snack rather than eating while distracted</li>
            </ul>

            <h2>Supermarket Finds</h2>
            <p>
              Look for these convenient options:
            </p>
            <ul>
              <li><strong>Tesco:</strong> Snack packs of fruit and vegetables</li>
              <li><strong>Sainsburys:</strong> Be Good to Yourself range</li>
              <li><strong>Aldi:</strong> Fit and Active snack bars</li>
              <li><strong>Asda:</strong> Good and Counted range</li>
              <li><strong>Boots:</strong> Shapers range for on-the-go</li>
            </ul>

            <h2>The Bottom Line</h2>
            <p>
              Smart snacking can actually support weight loss by preventing extreme hunger that leads to 
              overeating at meals. Stock up on these under-100-calorie options to stay satisfied between 
              meals without compromising your calorie goals.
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
