import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Metabolism Myths Debunked: What Science Really Says',
  description: 'Separate fact from fiction about metabolism, including common myths about metabolic damage and starvation mode.',
  alternates: {
    canonical: 'https://www.caloriecalculator.uk/blog/metabolism-myths-debunked/',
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
              12 Dec 2025
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              6 min read
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Metabolism Myths Debunked: What Science Really Says
          </h1>
          <p className="text-xl text-emerald-100 max-w-3xl">
            Separate fact from fiction about metabolism with evidence-based explanations.
          </p>
        </div>
      </section>

      <article className="py-12 md:py-16">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto prose">
            <p>
              Metabolism is one of the most misunderstood aspects of weight management. Myths about starvation 
              mode, metabolic damage, and metabolism-boosting foods persist despite scientific evidence. Let 
              us separate fact from fiction.
            </p>

            <h2>What Is Metabolism?</h2>
            <p>
              Metabolism refers to all the chemical processes in your body that convert food into energy. 
              Your metabolic rate determines how many calories you burn. It consists of:
            </p>
            <ul>
              <li><strong>BMR (60-70%):</strong> Basal Metabolic Rate - energy for basic functions at rest</li>
              <li><strong>TEF (10%):</strong> Thermic Effect of Food - energy to digest food</li>
              <li><strong>NEAT (15-20%):</strong> Non-Exercise Activity Thermogenesis - daily movement</li>
              <li><strong>EAT (5-10%):</strong> Exercise Activity Thermogenesis - intentional exercise</li>
            </ul>

            <h2>Myth 1: Starvation Mode Prevents Weight Loss</h2>
            
            <h3>The Myth</h3>
            <p>
              Eating too few calories puts your body in starvation mode, halting weight loss or causing 
              weight gain.
            </p>

            <h3>The Truth</h3>
            <p>
              While your metabolism does slow during prolonged calorie restriction, this adaptation (called 
              metabolic adaptation or adaptive thermogenesis) typically accounts for only 5-15% fewer calories 
              burned - not enough to stop weight loss entirely.
            </p>
            <p>
              If you are eating fewer calories than you burn, you will lose weight. The laws of physics apply. 
              However, very low calorie diets are not recommended because:
            </p>
            <ul>
              <li>They are hard to sustain</li>
              <li>They can cause muscle loss</li>
              <li>They may lack essential nutrients</li>
              <li>They often lead to binge eating</li>
            </ul>

            <h2>Myth 2: Your Metabolism Is Broken</h2>
            
            <h3>The Myth</h3>
            <p>
              Years of dieting have permanently damaged your metabolism.
            </p>

            <h3>The Truth</h3>
            <p>
              Research shows that metabolic adaptation is largely reversible. Studies of former Biggest Loser 
              contestants showed sustained metabolic slowing, but this is extreme. For most people:
            </p>
            <ul>
              <li>Metabolism rebounds after diet breaks</li>
              <li>Building muscle can increase metabolic rate</li>
              <li>Metabolic rate tracks closely with body mass</li>
            </ul>
            <p>
              If weight loss has stalled, the more likely explanation is calorie creep or decreased activity, 
              not a broken metabolism.
            </p>

            <h2>Myth 3: Eating Small Frequent Meals Boosts Metabolism</h2>
            
            <h3>The Myth</h3>
            <p>
              Eating 6 small meals instead of 3 larger ones keeps your metabolism running high.
            </p>

            <h3>The Truth</h3>
            <p>
              The thermic effect of food (TEF) depends on total calories consumed, not meal frequency. 
              Whether you eat 2,000 calories in 3 meals or 6, the TEF is the same.
            </p>
            <p>
              Choose the eating pattern that helps you control your total intake. Some people do better 
              with frequent small meals; others prefer fewer larger meals.
            </p>

            <h2>Myth 4: Certain Foods Boost Metabolism Significantly</h2>
            
            <h3>The Myth</h3>
            <p>
              Foods like green tea, chilli peppers, and grapefruit significantly boost metabolism.
            </p>

            <h3>The Truth</h3>
            <p>
              While some foods have very minor thermogenic effects, the impact is minimal:
            </p>
            <ul>
              <li>Green tea: May increase metabolism by 3-4% temporarily</li>
              <li>Caffeine: Slight increase, but tolerance develops</li>
              <li>Chilli peppers: Temporary minor effect</li>
              <li>Protein: Higher TEF than carbs or fat (20-30% vs 5-10%)</li>
            </ul>
            <p>
              None of these will cause meaningful weight loss on their own. The effect is typically 50-100 
              calories per day at most.
            </p>

            <h2>Myth 5: Thin People Have Fast Metabolisms</h2>
            
            <h3>The Myth</h3>
            <p>
              Naturally thin people can eat whatever they want because of fast metabolisms.
            </p>

            <h3>The Truth</h3>
            <p>
              Larger bodies actually have higher metabolic rates because they have more tissue to maintain. 
              Research shows that thin people:
            </p>
            <ul>
              <li>Often eat less than they think or report</li>
              <li>Tend to move more (higher NEAT)</li>
              <li>May naturally regulate appetite better</li>
              <li>Often have different eating behaviours</li>
            </ul>
            <p>
              Metabolic rate variation between individuals of similar size is typically only 200-300 calories.
            </p>

            <h2>Myth 6: Metabolism Slows Dramatically with Age</h2>
            
            <h3>The Myth</h3>
            <p>
              Your metabolism significantly slows down after 30, making weight gain inevitable.
            </p>

            <h3>The Truth</h3>
            <p>
              Recent research from Science journal found that metabolism remains stable from age 20-60, 
              declining only about 0.7% per year after 60.
            </p>
            <p>
              The weight gain associated with ageing is more likely due to:
            </p>
            <ul>
              <li>Decreased physical activity</li>
              <li>Loss of muscle mass from inactivity</li>
              <li>Changes in lifestyle and eating habits</li>
            </ul>

            <h2>What Actually Affects Metabolism</h2>
            <ul>
              <li><strong>Body size:</strong> Larger bodies burn more calories</li>
              <li><strong>Muscle mass:</strong> Muscle burns slightly more than fat at rest</li>
              <li><strong>Activity level:</strong> Both exercise and daily movement matter</li>
              <li><strong>Hormones:</strong> Thyroid conditions can affect metabolic rate</li>
              <li><strong>Sleep:</strong> Poor sleep can negatively impact metabolism</li>
              <li><strong>Genetics:</strong> Some variation exists but is often overstated</li>
            </ul>

            <h2>How to Support a Healthy Metabolism</h2>
            <ul>
              <li>Maintain or build muscle through resistance training</li>
              <li>Stay active throughout the day (high NEAT)</li>
              <li>Eat adequate protein</li>
              <li>Get enough sleep</li>
              <li>Avoid very low calorie diets</li>
              <li>Stay hydrated</li>
            </ul>

            <h2>The Bottom Line</h2>
            <p>
              Your metabolism is not as fragile or mysterious as popular culture suggests. While it does 
              adapt to changes in diet and activity, these adaptations are normal, modest, and largely 
              reversible. Focus on sustainable habits rather than metabolism hacks for long-term success.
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
