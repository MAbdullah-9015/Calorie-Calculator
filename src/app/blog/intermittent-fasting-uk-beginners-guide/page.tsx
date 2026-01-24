import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Intermittent Fasting UK: Complete Beginners Guide',
  description: 'Everything UK residents need to know about intermittent fasting, including NHS guidance, methods, and meal timing tips.',
  alternates: {
    canonical: 'https://www.caloriecalculator.uk/blog/intermittent-fasting-uk-beginners-guide/',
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
              30 Dec 2025
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              8 min read
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Intermittent Fasting UK: Complete Beginners Guide
          </h1>
          <p className="text-xl text-emerald-100 max-w-3xl">
            Everything UK residents need to know about intermittent fasting, including NHS guidance and meal timing.
          </p>
        </div>
      </section>

      <article className="py-12 md:py-16">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto prose">
            <p>
              Intermittent fasting (IF) has become one of the most popular dietary approaches in the UK. Rather 
              than focusing on what you eat, it focuses on when you eat. This guide covers everything you need 
              to know to get started safely and effectively.
            </p>

            <h2>What Is Intermittent Fasting?</h2>
            <p>
              Intermittent fasting is an eating pattern that cycles between periods of fasting and eating. It 
              does not specify which foods to eat but rather when you should eat them. The fasting periods 
              typically range from 12 to 36 hours.
            </p>

            <h2>Popular Intermittent Fasting Methods</h2>
            
            <h3>16:8 Method (Most Popular)</h3>
            <p>
              Fast for 16 hours and eat during an 8-hour window. For example:
            </p>
            <ul>
              <li>Skip breakfast</li>
              <li>First meal at 12pm</li>
              <li>Last meal by 8pm</li>
              <li>Only water, black coffee, or tea during fasting</li>
            </ul>

            <h3>5:2 Diet</h3>
            <p>
              Eat normally for 5 days, restrict calories to 500-600 for 2 non-consecutive days. This method 
              was popularised in the UK by Dr Michael Mosley.
            </p>
            <ul>
              <li>Monday: Normal eating</li>
              <li>Tuesday: Fast day (500-600 calories)</li>
              <li>Wednesday-Friday: Normal eating</li>
              <li>Saturday: Fast day (500-600 calories)</li>
              <li>Sunday: Normal eating</li>
            </ul>

            <h3>Eat-Stop-Eat</h3>
            <p>
              One or two 24-hour fasts per week. More challenging and not recommended for beginners.
            </p>

            <h3>12:12 Method (Beginner Friendly)</h3>
            <p>
              Fast for 12 hours, eat during 12 hours. This often means simply not eating after dinner 
              until breakfast.
            </p>

            <h2>Benefits of Intermittent Fasting</h2>
            
            <h3>Weight Loss</h3>
            <p>
              IF can help you eat fewer calories overall. The eating window restriction naturally limits 
              snacking opportunities. Studies show IF can lead to 3-8% weight loss over 3-24 weeks.
            </p>

            <h3>Simplicity</h3>
            <p>
              No complicated meal plans or calorie counting required (though combining IF with calorie 
              awareness improves results).
            </p>

            <h3>Metabolic Health</h3>
            <p>
              Research suggests IF may improve insulin sensitivity, reduce inflammation, and support 
              cellular repair processes.
            </p>

            <h2>What Does the NHS Say?</h2>
            <p>
              The NHS does not specifically endorse intermittent fasting but acknowledges it can be an 
              effective weight loss strategy for some people. They emphasise that:
            </p>
            <ul>
              <li>Any successful diet must create a calorie deficit</li>
              <li>The best diet is one you can stick to long-term</li>
              <li>IF is not suitable for everyone</li>
              <li>Consult your GP before starting if you have health conditions</li>
            </ul>

            <h2>Getting Started with 16:8</h2>
            
            <h3>Week 1: Transition Period</h3>
            <ul>
              <li>Start with 12:12 to ease in</li>
              <li>Gradually delay breakfast by 30 minutes each day</li>
              <li>Stay well hydrated during fasting hours</li>
              <li>Listen to your body</li>
            </ul>

            <h3>Week 2: Establish Your Window</h3>
            <ul>
              <li>Work towards your target eating window</li>
              <li>Find times that fit your schedule</li>
              <li>Popular windows: 12pm-8pm or 10am-6pm</li>
            </ul>

            <h3>Week 3 Onwards: Optimise</h3>
            <ul>
              <li>Focus on nutritious foods during eating window</li>
              <li>Ensure adequate protein intake</li>
              <li>Adjust window timing if needed</li>
            </ul>

            <h2>What to Eat and Drink</h2>
            
            <h3>During Fasting</h3>
            <ul>
              <li>Water (still or sparkling)</li>
              <li>Black coffee (no milk or sugar)</li>
              <li>Plain tea (green, black, herbal)</li>
              <li>Avoid: anything with calories</li>
            </ul>

            <h3>During Eating Window</h3>
            <p>
              Focus on nutrient-dense whole foods:
            </p>
            <ul>
              <li>Lean proteins (chicken, fish, eggs, legumes)</li>
              <li>Plenty of vegetables</li>
              <li>Whole grains</li>
              <li>Healthy fats (olive oil, avocado, nuts)</li>
              <li>Fruits in moderation</li>
            </ul>

            <h2>Common Mistakes to Avoid</h2>
            <ul>
              <li><strong>Overeating during eating window:</strong> IF is not a licence to binge</li>
              <li><strong>Not drinking enough water:</strong> Stay hydrated throughout the day</li>
              <li><strong>Starting too aggressively:</strong> Build up gradually</li>
              <li><strong>Ignoring hunger cues:</strong> Some hunger is normal, extreme discomfort is not</li>
              <li><strong>Poor food choices:</strong> Quality still matters</li>
            </ul>

            <h2>Who Should Avoid Intermittent Fasting?</h2>
            <p>
              IF is not suitable for everyone. Avoid or consult your doctor first if you:
            </p>
            <ul>
              <li>Are pregnant or breastfeeding</li>
              <li>Have diabetes (especially type 1)</li>
              <li>Have a history of eating disorders</li>
              <li>Are underweight</li>
              <li>Take medications that must be taken with food</li>
              <li>Have blood pressure issues</li>
              <li>Are under 18</li>
            </ul>

            <h2>Tips for Success</h2>
            <ul>
              <li><strong>Start on a non-work day:</strong> Easier to manage initial hunger</li>
              <li><strong>Keep busy during fasting:</strong> Distraction helps</li>
              <li><strong>Plan your meals:</strong> Know what you will eat when you break your fast</li>
              <li><strong>Be flexible:</strong> Adjust your window for social events</li>
              <li><strong>Track your progress:</strong> Note energy levels, hunger, and weight changes</li>
            </ul>

            <h2>Breaking Your Fast</h2>
            <p>
              After fasting, break your fast gently:
            </p>
            <ul>
              <li>Start with a small meal or snack</li>
              <li>Include protein and healthy fats</li>
              <li>Avoid very heavy or greasy foods initially</li>
              <li>Wait 15-20 minutes before eating more</li>
            </ul>

            <h2>The Bottom Line</h2>
            <p>
              Intermittent fasting can be an effective tool for weight loss and may offer additional health 
              benefits. The 16:8 method is the most sustainable for most people. Start slowly, listen to 
              your body, and remember that IF works best when combined with nutritious food choices during 
              your eating window.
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
