import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Weight Loss Plateaus: How to Break Through',
  description: 'Understand why weight loss stalls happen and learn evidence-based strategies to get back on track.',
  alternates: {
    canonical: 'https://www.caloriecalculator.uk/blog/weight-loss-plateaus-how-to-break-through/',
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
              8 Dec 2025
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              6 min read
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Weight Loss Plateaus: How to Break Through
          </h1>
          <p className="text-xl text-emerald-100 max-w-3xl">
            Understand why weight loss stalls happen and learn evidence-based strategies to get back on track.
          </p>
        </div>
      </section>

      <article className="py-12 md:py-16">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto prose">
            <p>
              You have been doing everything right, the weight has been coming off, and then suddenly... nothing. 
              The scale will not budge. Welcome to the weight loss plateau, one of the most frustrating experiences 
              in any weight loss journey. But understanding why it happens can help you break through.
            </p>

            <h2>What Is a Weight Loss Plateau?</h2>
            <p>
              A true plateau is when your weight remains the same for 3-4 weeks despite following your diet and 
              exercise plan consistently. Short stalls of a week or two are normal fluctuations, not plateaus.
            </p>

            <h2>Why Plateaus Happen</h2>

            <h3>1. Your Body Has Adapted</h3>
            <p>
              As you lose weight, your body requires fewer calories to function. A person who weighs 80kg burns 
              more calories at rest than they will at 70kg. Your original calorie deficit becomes smaller as 
              you shrink.
            </p>

            <h3>2. Metabolic Adaptation</h3>
            <p>
              Your body becomes more efficient at using energy during prolonged calorie restriction. This 
              metabolic slowdown is typically 5-15%, modest but meaningful over time.
            </p>

            <h3>3. Calorie Creep</h3>
            <p>
              Without realising it, you may be:
            </p>
            <ul>
              <li>Eating larger portions</li>
              <li>Snacking more frequently</li>
              <li>Being less precise with tracking</li>
              <li>Adding extras that you forget to count</li>
            </ul>

            <h3>4. Reduced Activity</h3>
            <p>
              You might be:
            </p>
            <ul>
              <li>Moving less throughout the day (lower NEAT)</li>
              <li>Less intense during workouts</li>
              <li>Skipping exercise sessions</li>
            </ul>

            <h3>5. Water Retention</h3>
            <p>
              Sometimes the scale lies. You could be losing fat but retaining water due to:
            </p>
            <ul>
              <li>Increased sodium intake</li>
              <li>Hormonal fluctuations</li>
              <li>New exercise routine causing muscle inflammation</li>
              <li>Stress and poor sleep</li>
            </ul>

            <h2>How to Break Through</h2>

            <h3>Step 1: Verify It Is a Real Plateau</h3>
            <ul>
              <li>Wait at least 3 weeks before making changes</li>
              <li>Track other measures: waist, hips, how clothes fit</li>
              <li>Consider body recomposition (losing fat, gaining muscle)</li>
            </ul>

            <h3>Step 2: Audit Your Tracking</h3>
            <ul>
              <li>Weigh food again instead of eyeballing</li>
              <li>Track everything including oils, sauces, and drinks</li>
              <li>Check portion sizes have not crept up</li>
              <li>Be honest about weekend eating</li>
            </ul>

            <h3>Step 3: Recalculate Your Needs</h3>
            <p>
              Use our calorie calculator with your current weight to get updated targets. You may need 
              100-200 fewer calories than when you started.
            </p>

            <h3>Step 4: Increase Activity</h3>
            <ul>
              <li>Add an extra walk each day</li>
              <li>Try a new type of exercise</li>
              <li>Increase workout intensity</li>
              <li>Focus on increasing daily steps (NEAT)</li>
            </ul>

            <h3>Step 5: Adjust Your Diet</h3>
            <ul>
              <li>Increase protein to preserve muscle (1.6-2g per kg)</li>
              <li>Reduce carbohydrates slightly if not already low</li>
              <li>Ensure adequate fibre for satiety</li>
              <li>Consider meal timing adjustments</li>
            </ul>

            <h2>Advanced Strategies</h2>

            <h3>Diet Break</h3>
            <p>
              Eating at maintenance calories for 1-2 weeks can:
            </p>
            <ul>
              <li>Reduce metabolic adaptation</li>
              <li>Restore hormone levels</li>
              <li>Give you a mental break</li>
              <li>Improve workout performance</li>
            </ul>

            <h3>Refeed Days</h3>
            <p>
              One day per week eating at maintenance, particularly higher carbohydrates, can boost leptin 
              (the satiety hormone) and provide psychological relief.
            </p>

            <h3>Calorie Cycling</h3>
            <p>
              Alternate between higher and lower calorie days. For example:
            </p>
            <ul>
              <li>5 days at deficit (e.g., 1,500 calories)</li>
              <li>2 days at maintenance (e.g., 2,000 calories)</li>
            </ul>
            <p>
              Weekly total remains the same but can help with adherence.
            </p>

            <h2>What NOT to Do</h2>
            <ul>
              <li><strong>Drastically cut calories:</strong> This often backfires</li>
              <li><strong>Do excessive cardio:</strong> Can increase hunger and cause burnout</li>
              <li><strong>Give up:</strong> Plateaus are temporary with the right approach</li>
              <li><strong>Try fad diets:</strong> Stick with sustainable methods</li>
            </ul>

            <h2>When to Maintain Instead</h2>
            <p>
              Consider a maintenance phase if:
            </p>
            <ul>
              <li>You have been dieting for 12+ weeks continuously</li>
              <li>You are feeling physically or mentally drained</li>
              <li>Your workouts are suffering significantly</li>
              <li>You are experiencing extreme hunger</li>
            </ul>
            <p>
              Spending 4-8 weeks at maintenance can reset your body before resuming weight loss.
            </p>

            <h2>The Bottom Line</h2>
            <p>
              Weight loss plateaus are a normal part of the journey, not a sign of failure. First verify it 
              is a true plateau, then systematically address potential causes. Usually, re-auditing your 
              tracking and recalculating your needs at your new weight is enough to restart progress.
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
