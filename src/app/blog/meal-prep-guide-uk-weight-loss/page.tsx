import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Meal Prep Guide UK: Save Time and Lose Weight',
  description: 'Master meal prepping with this comprehensive UK guide featuring budget-friendly recipes, storage tips, and weekly planning.',
  alternates: {
    canonical: 'https://www.caloriecalculator.uk/blog/meal-prep-guide-uk-weight-loss/',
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
              24 Dec 2025
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              7 min read
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Meal Prep Guide UK: Save Time and Lose Weight
          </h1>
          <p className="text-xl text-emerald-100 max-w-3xl">
            Master meal prepping with this comprehensive UK guide featuring budget-friendly recipes and storage tips.
          </p>
        </div>
      </section>

      <article className="py-12 md:py-16">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto prose">
            <p>
              Meal prepping is one of the most effective strategies for weight loss and healthy eating. By 
              preparing your meals in advance, you eliminate the daily decision fatigue that often leads to 
              poor food choices. This guide will show you how to meal prep effectively using UK supermarket 
              ingredients.
            </p>

            <h2>Why Meal Prep Works for Weight Loss</h2>
            <ul>
              <li><strong>Portion control:</strong> Pre-portioned meals prevent overeating</li>
              <li><strong>Calorie accuracy:</strong> You know exactly what is in each meal</li>
              <li><strong>Reduced temptation:</strong> No need for takeaways when dinner is ready</li>
              <li><strong>Cost savings:</strong> Buying in bulk and reducing food waste saves money</li>
              <li><strong>Time efficiency:</strong> Cook once, eat all week</li>
            </ul>

            <h2>Getting Started: Essential Equipment</h2>
            <p>
              You do not need fancy equipment, but these basics help:
            </p>
            <ul>
              <li>Glass or BPA-free plastic containers with lids (various sizes)</li>
              <li>A good set of sharp knives</li>
              <li>Large baking trays</li>
              <li>Slow cooker or instant pot (optional but useful)</li>
              <li>Digital food scale</li>
              <li>Freezer bags and labels</li>
            </ul>

            <h2>Planning Your Prep</h2>
            
            <h3>Step 1: Choose Your Meals</h3>
            <p>
              Start simple with 3-4 different meals for the week. Consider:
            </p>
            <ul>
              <li>Which meals do you struggle with most? (often lunch)</li>
              <li>What is your calorie target for each meal?</li>
              <li>Do you have access to a microwave at work?</li>
            </ul>

            <h3>Step 2: Write Your Shopping List</h3>
            <p>
              Group items by supermarket section to save time:
            </p>
            <ul>
              <li>Proteins (chicken, mince, fish, eggs)</li>
              <li>Vegetables (fresh and frozen)</li>
              <li>Carbohydrates (rice, pasta, potatoes)</li>
              <li>Store cupboard items (spices, oils, sauces)</li>
            </ul>

            <h3>Step 3: Set Aside Prep Time</h3>
            <p>
              Most people prep on Sunday. Allow 2-3 hours for a full week of meals.
            </p>

            <h2>Budget-Friendly Meal Prep Ideas</h2>
            
            <h3>Chicken and Rice Bowls (400 kcal each)</h3>
            <p>
              Makes 5 portions - approximately £1.50 per serving
            </p>
            <ul>
              <li>500g chicken breast</li>
              <li>300g brown rice (dry weight)</li>
              <li>2 heads of broccoli</li>
              <li>Cajun seasoning or fajita spice</li>
            </ul>
            <p>
              <strong>Method:</strong> Season and bake chicken at 200°C for 25 minutes. Cook rice according 
              to packet. Steam broccoli. Divide into 5 containers.
            </p>

            <h3>Turkey Mince Chilli (350 kcal per portion)</h3>
            <p>
              Makes 6 portions - approximately £1.20 per serving
            </p>
            <ul>
              <li>500g lean turkey mince</li>
              <li>2 tins chopped tomatoes</li>
              <li>2 tins kidney beans</li>
              <li>Onions, peppers, garlic</li>
              <li>Chilli powder, cumin, paprika</li>
            </ul>
            <p>
              <strong>Method:</strong> Brown mince, add vegetables and spices, pour in tomatoes and beans, 
              simmer for 30 minutes. Serve with cauliflower rice to keep calories low.
            </p>

            <h3>Overnight Oats (280 kcal per portion)</h3>
            <p>
              Makes 5 portions - approximately £0.50 per serving
            </p>
            <ul>
              <li>200g rolled oats</li>
              <li>500ml skimmed milk</li>
              <li>250g fat-free Greek yogurt</li>
              <li>Frozen berries</li>
              <li>Honey to taste</li>
            </ul>
            <p>
              <strong>Method:</strong> Mix oats, milk, and yogurt. Divide into jars. Add berries before 
              sealing. Drizzle with honey in the morning.
            </p>

            <h2>Storage Guidelines</h2>
            
            <h3>Refrigerator Storage (3-4 days)</h3>
            <ul>
              <li>Cooked chicken, fish, and meat</li>
              <li>Rice and grains (cool within 1 hour of cooking)</li>
              <li>Cut vegetables</li>
              <li>Overnight oats and chia puddings</li>
            </ul>

            <h3>Freezer Storage (2-3 months)</h3>
            <ul>
              <li>Soups and stews</li>
              <li>Cooked mince dishes (chilli, bolognese)</li>
              <li>Marinated raw meat</li>
              <li>Breakfast muffins and egg bites</li>
            </ul>

            <h3>Foods That Do Not Prep Well</h3>
            <ul>
              <li>Salad leaves (wilt quickly)</li>
              <li>Avocado (browns once cut)</li>
              <li>Fried foods (become soggy)</li>
              <li>Creamy pasta sauces (separate)</li>
            </ul>

            <h2>UK Supermarket Shopping Tips</h2>
            <ul>
              <li><strong>Aldi/Lidl:</strong> Best value for meat, cheese, and basics</li>
              <li><strong>Tesco:</strong> Good Clubcard deals on protein</li>
              <li><strong>Sainsburys:</strong> Quality frozen vegetables</li>
              <li><strong>Iceland:</strong> Budget-friendly frozen options</li>
              <li><strong>Costco:</strong> Bulk buying if you have membership</li>
            </ul>
            <p>
              Look for reduced items in the evening for extra savings. Yellow sticker meat can be frozen 
              immediately.
            </p>

            <h2>Sample Prep Day Schedule</h2>
            <ul>
              <li><strong>9:00am:</strong> Start slow cooker chilli</li>
              <li><strong>9:15am:</strong> Put rice on to cook</li>
              <li><strong>9:30am:</strong> Prep vegetables for the week</li>
              <li><strong>10:00am:</strong> Bake chicken breasts</li>
              <li><strong>10:30am:</strong> Make overnight oats</li>
              <li><strong>11:00am:</strong> Portion everything into containers</li>
              <li><strong>11:30am:</strong> Clean up and label containers</li>
            </ul>

            <h2>Tips for Success</h2>
            <ul>
              <li><strong>Start small:</strong> Prep just lunches for your first week</li>
              <li><strong>Use seasonings:</strong> Prevent boredom with different spices</li>
              <li><strong>Invest in good containers:</strong> Glass lasts longer and reheats better</li>
              <li><strong>Keep it simple:</strong> You do not need gourmet meals</li>
              <li><strong>Prep ingredients, not just meals:</strong> Chopped veg saves weeknight time</li>
              <li><strong>Have backup options:</strong> Keep healthy frozen meals for emergencies</li>
            </ul>

            <h2>The Bottom Line</h2>
            <p>
              Meal prepping is a powerful tool for weight loss that saves both time and money. Start with 
              one meal type, master the basics, and gradually expand. With a little practice, you will wonder 
              how you ever managed without it.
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
