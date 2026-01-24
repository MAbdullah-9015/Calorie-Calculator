import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Quick Healthy Dinner Recipes Under 30 Minutes',
  description: 'Fast and nutritious dinner recipes perfect for busy weeknights. All under 30 minutes and designed for weight loss.',
  alternates: {
    canonical: 'https://www.caloriecalculator.uk/blog/quick-healthy-dinner-recipes-under-30-minutes/',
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
              26 Dec 2025
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              10 min read
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Quick Healthy Dinner Recipes Under 30 Minutes
          </h1>
          <p className="text-xl text-emerald-100 max-w-3xl">
            Delicious, nutritious dinners for busy people who want to stay on track with weight loss.
          </p>
        </div>
      </section>

      <article className="py-12 md:py-16">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto prose">
            <p>
              Getting home late and tired is when diet plans fall apart. Having a repertoire of quick, 
              healthy dinners means you can eat well even on your busiest nights. All these recipes 
              take 30 minutes or less and support your weight loss goals.
            </p>

            <h2>1. Lemon Herb Salmon with Asparagus</h2>
            <p><strong>Calories:</strong> 380 | <strong>Protein:</strong> 35g | <strong>Time:</strong> 20 minutes</p>
            
            <h3>Ingredients (serves 2)</h3>
            <ul>
              <li>2 salmon fillets (125g each)</li>
              <li>200g asparagus</li>
              <li>1 lemon</li>
              <li>2 cloves garlic, minced</li>
              <li>Fresh dill</li>
              <li>1 tbsp olive oil</li>
              <li>Salt and pepper</li>
            </ul>

            <h3>Method</h3>
            <ol>
              <li>Preheat oven to 200°C</li>
              <li>Place salmon and asparagus on a baking tray</li>
              <li>Drizzle with olive oil, lemon juice, garlic</li>
              <li>Season and top with dill</li>
              <li>Bake for 15 minutes until salmon flakes easily</li>
            </ol>

            <h2>2. Chicken Stir-Fry</h2>
            <p><strong>Calories:</strong> 420 | <strong>Protein:</strong> 38g | <strong>Time:</strong> 20 minutes</p>

            <h3>Ingredients (serves 2)</h3>
            <ul>
              <li>250g chicken breast, sliced</li>
              <li>200g mixed stir-fry vegetables</li>
              <li>2 tbsp soy sauce (low sodium)</li>
              <li>1 tbsp honey</li>
              <li>1 tsp sesame oil</li>
              <li>2 cloves garlic</li>
              <li>1 tsp ginger</li>
              <li>150g cooked rice</li>
            </ul>

            <h3>Method</h3>
            <ol>
              <li>Cook rice according to packet instructions</li>
              <li>Stir-fry chicken in a hot wok until cooked</li>
              <li>Add vegetables and stir-fry for 3-4 minutes</li>
              <li>Mix soy sauce, honey, garlic, ginger</li>
              <li>Add sauce and cook 1 minute</li>
              <li>Serve over rice with sesame oil drizzled on top</li>
            </ol>

            <h2>3. Mediterranean Prawn Pasta</h2>
            <p><strong>Calories:</strong> 450 | <strong>Protein:</strong> 32g | <strong>Time:</strong> 25 minutes</p>

            <h3>Ingredients (serves 2)</h3>
            <ul>
              <li>150g wholewheat pasta</li>
              <li>200g king prawns</li>
              <li>200g cherry tomatoes, halved</li>
              <li>2 cloves garlic</li>
              <li>Handful of fresh basil</li>
              <li>30g feta cheese, crumbled</li>
              <li>1 tbsp olive oil</li>
              <li>Chilli flakes (optional)</li>
            </ul>

            <h3>Method</h3>
            <ol>
              <li>Cook pasta according to packet instructions</li>
              <li>Sauté garlic in olive oil for 30 seconds</li>
              <li>Add prawns and cook until pink (3 minutes)</li>
              <li>Add tomatoes and cook until softened</li>
              <li>Toss with drained pasta</li>
              <li>Top with feta, basil, and chilli flakes</li>
            </ol>

            <h2>4. Turkey Mince Lettuce Wraps</h2>
            <p><strong>Calories:</strong> 320 | <strong>Protein:</strong> 35g | <strong>Time:</strong> 15 minutes</p>

            <h3>Ingredients (serves 2)</h3>
            <ul>
              <li>250g turkey mince</li>
              <li>1 head romaine lettuce</li>
              <li>1 carrot, grated</li>
              <li>2 spring onions, sliced</li>
              <li>2 tbsp hoisin sauce</li>
              <li>1 tbsp soy sauce</li>
              <li>1 tsp sesame oil</li>
            </ul>

            <h3>Method</h3>
            <ol>
              <li>Brown turkey mince in a pan</li>
              <li>Add hoisin and soy sauce, stir through</li>
              <li>Separate lettuce leaves for wraps</li>
              <li>Spoon mince into lettuce cups</li>
              <li>Top with carrot, spring onion, sesame oil</li>
            </ol>

            <h2>5. One-Pan Cod with Roasted Vegetables</h2>
            <p><strong>Calories:</strong> 340 | <strong>Protein:</strong> 30g | <strong>Time:</strong> 25 minutes</p>

            <h3>Ingredients (serves 2)</h3>
            <ul>
              <li>2 cod fillets (150g each)</li>
              <li>200g cherry tomatoes</li>
              <li>1 courgette, sliced</li>
              <li>1 yellow pepper, sliced</li>
              <li>2 tbsp pesto</li>
              <li>1 tbsp olive oil</li>
            </ul>

            <h3>Method</h3>
            <ol>
              <li>Preheat oven to 200°C</li>
              <li>Toss vegetables with olive oil on baking tray</li>
              <li>Roast for 10 minutes</li>
              <li>Add cod fillets, spread pesto on top</li>
              <li>Roast for another 12-15 minutes</li>
            </ol>

            <h2>6. Black Bean Tacos</h2>
            <p><strong>Calories:</strong> 400 | <strong>Protein:</strong> 18g | <strong>Time:</strong> 15 minutes</p>

            <h3>Ingredients (serves 2)</h3>
            <ul>
              <li>1 tin black beans, drained</li>
              <li>4 small corn tortillas</li>
              <li>1 avocado</li>
              <li>100g salsa</li>
              <li>Lime juice</li>
              <li>Fresh coriander</li>
              <li>1 tsp cumin</li>
            </ul>

            <h3>Method</h3>
            <ol>
              <li>Heat black beans with cumin</li>
              <li>Warm tortillas in a dry pan</li>
              <li>Mash avocado with lime juice</li>
              <li>Assemble tacos with beans, guacamole, salsa, coriander</li>
            </ol>

            <h2>7. Egg Fried Rice</h2>
            <p><strong>Calories:</strong> 380 | <strong>Protein:</strong> 18g | <strong>Time:</strong> 15 minutes</p>

            <h3>Ingredients (serves 2)</h3>
            <ul>
              <li>200g cooked rice (ideally day-old)</li>
              <li>3 eggs, beaten</li>
              <li>100g frozen peas</li>
              <li>2 spring onions</li>
              <li>2 tbsp soy sauce</li>
              <li>1 tbsp sesame oil</li>
            </ul>

            <h3>Method</h3>
            <ol>
              <li>Scramble eggs in wok, set aside</li>
              <li>Stir-fry rice and peas for 3 minutes</li>
              <li>Add eggs back, soy sauce, sesame oil</li>
              <li>Top with spring onions</li>
            </ol>

            <h2>8. Greek Chicken Salad</h2>
            <p><strong>Calories:</strong> 420 | <strong>Protein:</strong> 40g | <strong>Time:</strong> 20 minutes</p>

            <h3>Ingredients (serves 2)</h3>
            <ul>
              <li>250g chicken breast</li>
              <li>1 cucumber, diced</li>
              <li>200g cherry tomatoes</li>
              <li>Red onion, sliced</li>
              <li>50g feta cheese</li>
              <li>Olives</li>
              <li>2 tbsp olive oil</li>
              <li>Dried oregano</li>
            </ul>

            <h3>Method</h3>
            <ol>
              <li>Season chicken with oregano and grill for 6-7 minutes each side</li>
              <li>Combine salad ingredients in a bowl</li>
              <li>Slice chicken and place on top</li>
              <li>Drizzle with olive oil and lemon juice</li>
            </ol>

            <h2>Quick Dinner Tips</h2>
            <ul>
              <li><strong>Batch cook protein:</strong> Grill extra chicken on Sunday for quick weeknight meals</li>
              <li><strong>Keep frozen vegetables:</strong> Just as nutritious and ready in minutes</li>
              <li><strong>Stock your cupboard:</strong> Tinned beans, passata, and grains are lifesavers</li>
              <li><strong>Prep ingredients:</strong> Wash and chop vegetables on Sunday</li>
              <li><strong>Use a timer:</strong> Multitask while things cook</li>
            </ul>

            <h2>The Bottom Line</h2>
            <p>
              Eating healthy does not require hours in the kitchen. With the right recipes and a 
              bit of planning, you can have nutritious, delicious dinners on the table in under 
              30 minutes. Keep these recipes in rotation for stress-free weeknight eating.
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
