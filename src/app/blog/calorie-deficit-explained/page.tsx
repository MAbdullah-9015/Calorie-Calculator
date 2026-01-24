import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Calorie Deficit Explained: The Science of Weight Loss',
  description: 'Understand how calorie deficits work and learn to create a sustainable deficit for healthy weight loss with NHS-aligned guidance.',
  alternates: {
    canonical: 'https://www.caloriecalculator.uk/blog/calorie-deficit-explained/',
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
              6 min read
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Calorie Deficit Explained: The Science of Weight Loss
          </h1>
          <p className="text-xl text-emerald-100 max-w-3xl">
            Understand how calorie deficits work and learn to create a sustainable deficit for healthy weight loss.
          </p>
        </div>
      </section>

      <article className="py-12 md:py-16">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto prose">
            <p>
              At its core, weight loss comes down to one fundamental principle: you must burn more calories 
              than you consume. This is called a calorie deficit. Understanding this concept is essential 
              for anyone looking to lose weight effectively and sustainably.
            </p>

            <h2>What Is a Calorie Deficit?</h2>
            <p>
              A calorie deficit occurs when you consume fewer calories than your body needs to maintain its 
              current weight. When this happens, your body must use stored energy (primarily fat) to make up 
              the difference, resulting in weight loss.
            </p>
            <p>
              The equation is simple:
            </p>
            <ul>
              <li><strong>Calorie deficit</strong> = Weight loss</li>
              <li><strong>Calorie balance</strong> = Weight maintenance</li>
              <li><strong>Calorie surplus</strong> = Weight gain</li>
            </ul>

            <h2>How Many Calories Are in a Pound of Fat?</h2>
            <p>
              One pound (0.45kg) of body fat contains approximately 3,500 calories. This means:
            </p>
            <ul>
              <li>A 500-calorie daily deficit = 1 pound lost per week</li>
              <li>A 600-calorie daily deficit = roughly 1.2 pounds lost per week</li>
              <li>A 1,000-calorie daily deficit = 2 pounds lost per week</li>
            </ul>
            <p>
              The NHS recommends a 600-calorie daily deficit for safe, sustainable weight loss of about 
              0.5-1kg (1-2 pounds) per week.
            </p>

            <h2>Calculating Your Calorie Needs</h2>
            
            <h3>Step 1: Find Your BMR</h3>
            <p>
              Your Basal Metabolic Rate (BMR) is the number of calories your body burns at complete rest, 
              just to keep you alive. It accounts for breathing, circulation, cell production, and other 
              basic functions.
            </p>

            <h3>Step 2: Calculate Your TDEE</h3>
            <p>
              Your Total Daily Energy Expenditure (TDEE) is your BMR multiplied by an activity factor. 
              This represents the total calories you burn in a day, including all movement and exercise.
            </p>
            <ul>
              <li>Sedentary (desk job, little exercise): BMR × 1.2</li>
              <li>Lightly active (light exercise 1-3 days/week): BMR × 1.375</li>
              <li>Moderately active (moderate exercise 3-5 days/week): BMR × 1.55</li>
              <li>Very active (hard exercise 6-7 days/week): BMR × 1.725</li>
              <li>Extremely active (very hard exercise, physical job): BMR × 1.9</li>
            </ul>

            <h3>Step 3: Create Your Deficit</h3>
            <p>
              Subtract your chosen deficit from your TDEE:
            </p>
            <ul>
              <li>TDEE 2,000 - 500 deficit = 1,500 calories daily for weight loss</li>
              <li>TDEE 2,500 - 600 deficit = 1,900 calories daily for weight loss</li>
            </ul>

            <h2>NHS Recommendations</h2>
            <p>
              The NHS advises:
            </p>
            <ul>
              <li>Men should consume around 1,900 calories daily to lose about 0.5kg per week</li>
              <li>Women should consume around 1,400 calories daily to lose about 0.5kg per week</li>
              <li>Do not go below 1,200 calories (women) or 1,500 calories (men) without medical supervision</li>
            </ul>

            <h2>Creating a Deficit: Two Approaches</h2>
            
            <h3>1. Eating Less</h3>
            <p>
              Reduce your calorie intake through smaller portions, lower-calorie food choices, and 
              eliminating unnecessary snacking.
            </p>

            <h3>2. Moving More</h3>
            <p>
              Increase your activity level to burn more calories through exercise and daily movement.
            </p>

            <h3>The Best Approach: Combination</h3>
            <p>
              Most experts recommend combining both strategies. For a 600-calorie deficit, you might:
            </p>
            <ul>
              <li>Eat 400 fewer calories</li>
              <li>Burn 200 extra calories through exercise</li>
            </ul>
            <p>
              This approach is more sustainable and helps preserve muscle mass.
            </p>

            <h2>Common Mistakes with Calorie Deficits</h2>
            
            <h3>Going Too Aggressive</h3>
            <p>
              Very low calorie diets (VLCDs) below 800 calories are hard to sustain, can cause muscle loss, 
              and may slow your metabolism. They should only be followed under medical supervision.
            </p>

            <h3>Not Accounting for Exercise Calories</h3>
            <p>
              If you exercise intensely, you may need to eat more to fuel your workouts while still 
              maintaining an appropriate deficit.
            </p>

            <h3>Weekend Overeating</h3>
            <p>
              A 500-calorie daily deficit Monday-Friday can be wiped out by overeating on weekends. 
              Consistency matters more than perfection.
            </p>

            <h3>Ignoring Food Quality</h3>
            <p>
              While calories matter for weight, nutrition matters for health. Focus on nutrient-dense 
              foods that keep you satisfied.
            </p>

            <h2>Signs Your Deficit Is Too Large</h2>
            <ul>
              <li>Constant hunger and food obsession</li>
              <li>Extreme fatigue and low energy</li>
              <li>Poor workout performance</li>
              <li>Hair loss or brittle nails</li>
              <li>Mood swings and irritability</li>
              <li>Loss of menstrual cycle (women)</li>
              <li>Frequent illness</li>
            </ul>

            <h2>Maintaining Your Deficit Long-Term</h2>
            <ul>
              <li><strong>Track your intake:</strong> Use an app or food diary for accuracy</li>
              <li><strong>Plan your meals:</strong> Reduce impulsive eating decisions</li>
              <li><strong>Eat protein at every meal:</strong> Helps preserve muscle and increases satiety</li>
              <li><strong>Stay hydrated:</strong> Sometimes thirst is mistaken for hunger</li>
              <li><strong>Get enough sleep:</strong> Poor sleep increases hunger hormones</li>
              <li><strong>Be patient:</strong> Sustainable weight loss takes time</li>
            </ul>

            <h2>What About Metabolic Adaptation?</h2>
            <p>
              As you lose weight, your body adapts by burning fewer calories. This is normal and does not 
              mean your metabolism is damaged. To continue losing weight, you may need to:
            </p>
            <ul>
              <li>Recalculate your TDEE at your new weight</li>
              <li>Increase physical activity slightly</li>
              <li>Take periodic diet breaks to maintain sanity</li>
            </ul>

            <h2>The Bottom Line</h2>
            <p>
              A calorie deficit is the foundation of weight loss. The NHS-recommended 600-calorie deficit 
              provides a sustainable rate of loss while still allowing you to eat satisfying meals and 
              maintain energy levels. Calculate your needs, create a moderate deficit, and stay consistent 
              for long-term success.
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
