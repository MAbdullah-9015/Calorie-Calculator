import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Weight Loss After 40: UK Guide for Men and Women',
  description: 'Why weight loss becomes harder after 40 and evidence-based strategies for successful fat loss in your 40s, 50s and beyond.',
  alternates: {
    canonical: 'https://www.caloriecalculator.uk/blog/weight-loss-after-40-uk-guide/',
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
              10 min read
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Weight Loss After 40: UK Guide for Men and Women
          </h1>
          <p className="text-xl text-emerald-100 max-w-3xl">
            Evidence-based strategies for losing weight in your 40s, 50s and beyond.
          </p>
        </div>
      </section>

      <article className="py-12 md:py-16">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto prose">
            <p>
              If you have noticed weight loss becoming harder as you get older, you are not imagining 
              it. Physiological changes after 40 make maintaining a healthy weight more challenging. 
              But with the right approach, successful weight loss is absolutely achievable at any age.
            </p>

            <h2>Why Weight Loss Gets Harder After 40</h2>

            <h3>Muscle Loss</h3>
            <p>
              Adults lose approximately 3-8% of muscle mass per decade after 30, accelerating after 
              50. Since muscle burns more calories than fat at rest, less muscle means a lower 
              metabolism.
            </p>

            <h3>Hormonal Changes</h3>
            <p>
              <strong>For women:</strong> Perimenopause and menopause cause oestrogen decline, which:
            </p>
            <ul>
              <li>Promotes fat storage around the abdomen</li>
              <li>Affects sleep quality</li>
              <li>Can increase appetite</li>
              <li>Reduces insulin sensitivity</li>
            </ul>
            <p>
              <strong>For men:</strong> Testosterone gradually declines, leading to:
            </p>
            <ul>
              <li>Reduced muscle mass</li>
              <li>Increased body fat</li>
              <li>Lower energy levels</li>
            </ul>

            <h3>Reduced Activity</h3>
            <p>
              Many people naturally become less active with age due to:
            </p>
            <ul>
              <li>Demanding careers and responsibilities</li>
              <li>Joint issues limiting exercise options</li>
              <li>General fatigue</li>
              <li>Less leisure time</li>
            </ul>

            <h3>Metabolic Slowdown</h3>
            <p>
              Basal metabolic rate decreases by about 1-2% per decade after 20. Combined with 
              muscle loss, this can mean needing 200-300 fewer calories daily than in your 20s.
            </p>

            <h2>Strategies for Weight Loss After 40</h2>

            <h3>1. Prioritise Protein</h3>
            <p>
              Higher protein intake becomes even more important over 40:
            </p>
            <ul>
              <li>Aim for 1.2-1.6g per kg bodyweight (higher end for active individuals)</li>
              <li>Distribute protein evenly across meals</li>
              <li>Include protein at every meal and snack</li>
              <li>Helps preserve muscle during weight loss</li>
              <li>More filling than carbs or fats</li>
            </ul>

            <h3>2. Strength Training Is Non-Negotiable</h3>
            <p>
              Resistance exercise is the most powerful tool against age-related muscle loss:
            </p>
            <ul>
              <li>Aim for 2-3 sessions per week minimum</li>
              <li>Work all major muscle groups</li>
              <li>Progressive overload: gradually increase weight</li>
              <li>Focus on compound movements: squats, deadlifts, presses, rows</li>
              <li>Can start with bodyweight exercises or resistance bands</li>
            </ul>
            <p>
              Building or maintaining muscle keeps your metabolism higher and improves body 
              composition even if the scale does not move dramatically.
            </p>

            <h3>3. Address Sleep</h3>
            <p>
              Poor sleep significantly impairs weight loss:
            </p>
            <ul>
              <li>Increases hunger hormones</li>
              <li>Reduces willpower</li>
              <li>Impairs muscle recovery</li>
              <li>Affects insulin sensitivity</li>
            </ul>
            <p>
              Tips for better sleep:
            </p>
            <ul>
              <li>Consistent bedtime and wake time</li>
              <li>Cool, dark bedroom</li>
              <li>Limit screens before bed</li>
              <li>Avoid caffeine after 2pm</li>
              <li>Consider speaking to your GP if you have persistent issues</li>
            </ul>

            <h3>4. Manage Stress</h3>
            <p>
              Chronic stress elevates cortisol, which:
            </p>
            <ul>
              <li>Promotes belly fat storage</li>
              <li>Increases appetite, especially for comfort foods</li>
              <li>Interferes with sleep</li>
              <li>Reduces motivation to exercise</li>
            </ul>
            <p>
              Stress management techniques:
            </p>
            <ul>
              <li>Regular exercise</li>
              <li>Mindfulness or meditation</li>
              <li>Social connection</li>
              <li>Hobbies and leisure time</li>
              <li>Saying no to excess commitments</li>
            </ul>

            <h3>5. Recalculate Your Calorie Needs</h3>
            <p>
              Your TDEE at 45 is lower than at 25. Use our calculator with your current stats and 
              activity level. You may need fewer calories than you think, but do not drop too low 
              as extreme restriction backfires at any age.
            </p>

            <h3>6. Focus on Food Quality</h3>
            <p>
              With fewer calories to work with, each calorie matters more:
            </p>
            <ul>
              <li>Prioritise whole, unprocessed foods</li>
              <li>Plenty of vegetables for volume and nutrients</li>
              <li>Adequate fibre for gut health and satiety</li>
              <li>Limit ultra-processed foods</li>
              <li>Stay hydrated</li>
            </ul>

            <h3>7. Be Patient and Realistic</h3>
            <p>
              Weight loss may be slower than when younger:
            </p>
            <ul>
              <li>Aim for 0.5-1lb per week, not more</li>
              <li>Focus on trends over weeks, not daily fluctuations</li>
              <li>Measure success beyond the scale: energy, strength, how clothes fit</li>
              <li>Consider body recomposition: losing fat while gaining muscle</li>
            </ul>

            <h2>Special Considerations for Women</h2>

            <h3>Perimenopause and Menopause</h3>
            <p>
              The hormonal shifts during this time can make weight loss particularly challenging:
            </p>
            <ul>
              <li><strong>HRT:</strong> Discuss with your GP whether hormone replacement therapy 
              might help with symptoms including weight management</li>
              <li><strong>Reduced oestrogen:</strong> Makes strength training even more important 
              for bone and muscle health</li>
              <li><strong>Sleep disruption:</strong> Hot flushes and night sweats affect rest; 
              address with your doctor</li>
              <li><strong>Mood changes:</strong> Emotional eating may increase; be aware and 
              have strategies ready</li>
            </ul>

            <h2>Special Considerations for Men</h2>

            <h3>Testosterone Decline</h3>
            <ul>
              <li>Strength training naturally supports testosterone</li>
              <li>Adequate sleep is crucial for hormone production</li>
              <li>Maintain healthy body fat levels (excess fat converts testosterone to oestrogen)</li>
              <li>Consider checking levels with your GP if you have symptoms of low testosterone</li>
            </ul>

            <h2>NHS Resources</h2>
            <p>
              Free NHS support available:
            </p>
            <ul>
              <li><strong>NHS Weight Loss Plan:</strong> 12-week programme</li>
              <li><strong>GP referral:</strong> To weight management services</li>
              <li><strong>NHS Health Check:</strong> Free for 40-74 year olds, includes weight advice</li>
              <li><strong>Better Health:</strong> NHS platform with free tools</li>
            </ul>

            <h2>When to See Your GP</h2>
            <p>
              Consult your doctor if:
            </p>
            <ul>
              <li>You have not lost weight despite consistent effort</li>
              <li>You experience unexplained weight gain</li>
              <li>You have symptoms of thyroid issues (fatigue, feeling cold, constipation)</li>
              <li>You want to discuss HRT or testosterone levels</li>
              <li>You have joint issues limiting exercise</li>
            </ul>

            <h2>The Bottom Line</h2>
            <p>
              Weight loss after 40 requires adapting your approach but is absolutely achievable. 
              Prioritise protein and strength training to preserve muscle, address sleep and stress, 
              recalculate your calorie needs, and be patient with the process. Focus on sustainable 
              changes that improve your health and quality of life, not just the number on the scale.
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
