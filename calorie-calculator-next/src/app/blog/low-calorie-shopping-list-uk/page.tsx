import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, Calendar, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Low Calorie Shopping List UK: Budget-Friendly Guide',
  description: 'Your ultimate guide to shopping for low-calorie foods in UK supermarkets. Budget-friendly options from Tesco, Sainsbury\'s, Asda, and more.',
  alternates: {
    canonical: 'https://www.caloriecalculator.uk/blog/low-calorie-shopping-list-uk/',
  },
}

export default function LowCalorieShoppingPage() {
  return (
    <article className="pb-16">
      {/* Hero */}
      <div className="gradient-primary py-12 md:py-20">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <Link href="/blog" className="inline-flex items-center gap-2 text-primary-200 hover:text-white mb-6 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>
            
            <span className="badge bg-white/20 text-white mb-4">Shopping</span>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 text-balance">
              Low Calorie Shopping List UK: Budget-Friendly Guide
            </h1>
            
            <div className="flex flex-wrap items-center gap-4 text-primary-100">
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                5 January 2026
              </span>
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                6 min read
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container-custom py-12">
        <div className="max-w-3xl mx-auto">
          <div className="prose prose-lg prose-slate max-w-none">
            <p className="lead text-xl text-slate-600 mb-8">
              Eating healthy doesn't have to break the bank. This guide will help you fill your 
              trolley with nutritious, low-calorie foods from UK supermarkets while sticking to 
              your budget.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">🥬 Vegetables (Low Cal Stars)</h2>
            <p className="text-slate-700 mb-4">
              Vegetables should form the foundation of any low-calorie diet. They're high in nutrients 
              and fibre while being naturally low in calories.
            </p>
            <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-6 my-6">
              <h4 className="font-semibold text-emerald-900 mb-3">Best Value Picks</h4>
              <ul className="text-emerald-800 space-y-1">
                <li>🥒 Cucumber - ~15 kcal per 100g</li>
                <li>🥬 Lettuce - ~14 kcal per 100g</li>
                <li>🍅 Tomatoes - ~18 kcal per 100g</li>
                <li>🥕 Carrots - ~41 kcal per 100g</li>
                <li>🥦 Broccoli - ~34 kcal per 100g</li>
                <li>🫛 Courgette - ~17 kcal per 100g</li>
                <li>🌶️ Peppers - ~20 kcal per 100g</li>
                <li>🧅 Onions - ~40 kcal per 100g</li>
              </ul>
            </div>
            <p className="text-slate-600 text-sm mb-6">
              <strong>Budget tip:</strong> Frozen vegetables are just as nutritious as fresh and 
              often cheaper. Aldi and Lidl frozen veg bags are excellent value.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">🍗 Lean Proteins</h2>
            <p className="text-slate-700 mb-4">
              Protein keeps you feeling full and helps maintain muscle mass during weight loss.
            </p>
            <ul className="list-disc pl-6 text-slate-700 mb-6 space-y-2">
              <li><strong>Chicken breast</strong> - ~165 kcal per 100g (cooked)</li>
              <li><strong>Turkey mince (lean)</strong> - ~170 kcal per 100g</li>
              <li><strong>White fish (cod, haddock)</strong> - ~80-90 kcal per 100g</li>
              <li><strong>Eggs</strong> - ~78 kcal per large egg</li>
              <li><strong>Quorn mince</strong> - ~102 kcal per 100g</li>
              <li><strong>Prawns</strong> - ~99 kcal per 100g</li>
            </ul>

            <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 my-8">
              <h4 className="font-semibold text-blue-900 mb-2">Budget Tip: Supermarket Own Brands</h4>
              <p className="text-blue-800">
                Tesco, Sainsbury's, and Asda own-brand chicken breasts are typically 30-40% cheaper 
                than branded options with identical nutritional value.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">🥛 Dairy & Alternatives</h2>
            <ul className="list-disc pl-6 text-slate-700 mb-6 space-y-2">
              <li><strong>Skimmed milk</strong> - ~35 kcal per 100ml</li>
              <li><strong>0% Greek yoghurt</strong> - ~57 kcal per 100g</li>
              <li><strong>Cottage cheese (low fat)</strong> - ~72 kcal per 100g</li>
              <li><strong>Unsweetened almond milk</strong> - ~13 kcal per 100ml</li>
              <li><strong>Light cheese triangles</strong> - ~25 kcal each</li>
            </ul>

            <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">🍞 Carbohydrates</h2>
            <p className="text-slate-700 mb-4">
              Choose wholegrain options for more fibre and sustained energy:
            </p>
            <ul className="list-disc pl-6 text-slate-700 mb-6 space-y-2">
              <li><strong>Wholemeal bread (thin sliced)</strong> - ~55 kcal per slice</li>
              <li><strong>Brown rice (cooked)</strong> - ~111 kcal per 100g</li>
              <li><strong>Oats</strong> - ~68 kcal per 20g serving (dry)</li>
              <li><strong>Sweet potato</strong> - ~86 kcal per 100g</li>
              <li><strong>Couscous</strong> - ~112 kcal per 100g (cooked)</li>
            </ul>

            <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">🫘 Store Cupboard Essentials</h2>
            <ul className="list-disc pl-6 text-slate-700 mb-6 space-y-2">
              <li><strong>Tinned tomatoes</strong> - ~20 kcal per 100g</li>
              <li><strong>Chickpeas (tinned, drained)</strong> - ~115 kcal per 100g</li>
              <li><strong>Baked beans (reduced sugar)</strong> - ~73 kcal per 100g</li>
              <li><strong>Lentils</strong> - ~100 kcal per 100g (cooked)</li>
              <li><strong>Stock cubes (low salt)</strong> - ~8 kcal each</li>
            </ul>

            <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">🍎 Fruits</h2>
            <ul className="list-disc pl-6 text-slate-700 mb-6 space-y-2">
              <li><strong>Apples</strong> - ~52 kcal per 100g</li>
              <li><strong>Strawberries</strong> - ~32 kcal per 100g</li>
              <li><strong>Oranges</strong> - ~47 kcal per 100g</li>
              <li><strong>Watermelon</strong> - ~30 kcal per 100g</li>
              <li><strong>Grapes</strong> - ~67 kcal per 100g</li>
            </ul>

            <div className="bg-amber-50 border border-amber-100 rounded-xl p-6 my-8">
              <h4 className="font-semibold text-amber-900 mb-2">Watch Out For</h4>
              <p className="text-amber-800">
                Dried fruits and fruit juices are much higher in calories. A 150ml glass of 
                orange juice has about 65 kcal vs. a whole orange at 62 kcal - but the whole 
                orange has more fibre and keeps you fuller.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">UK Supermarket Low-Cal Finds</h2>
            <div className="grid gap-4 my-6">
              <div className="bg-slate-50 rounded-xl p-4">
                <h4 className="font-semibold text-slate-900">Tesco</h4>
                <p className="text-slate-600 text-sm">Tesco Light Choices range, Hearty Food Co. ready meals (under 400 kcal)</p>
              </div>
              <div className="bg-slate-50 rounded-xl p-4">
                <h4 className="font-semibold text-slate-900">Sainsbury's</h4>
                <p className="text-slate-600 text-sm">My Goodness! range, Be Good to Yourself (being phased out but still available)</p>
              </div>
              <div className="bg-slate-50 rounded-xl p-4">
                <h4 className="font-semibold text-slate-900">Aldi</h4>
                <p className="text-slate-600 text-sm">Slim Well range - excellent value ready meals under 350 kcal</p>
              </div>
              <div className="bg-slate-50 rounded-xl p-4">
                <h4 className="font-semibold text-slate-900">M&S</h4>
                <p className="text-slate-600 text-sm">Count on Us range - premium low-calorie ready meals</p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-12 p-8 bg-gradient-to-br from-primary-500 to-purple-600 rounded-2xl text-center">
            <h3 className="text-2xl font-bold text-white mb-3">
              Calculate Your Daily Calorie Budget
            </h3>
            <p className="text-primary-100 mb-6">
              Find out exactly how many calories you need per day to reach your goals.
            </p>
            <Link href="/#calculator" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary-600 font-semibold rounded-xl hover:bg-primary-50 transition-colors">
              Use Our Calculator
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}
