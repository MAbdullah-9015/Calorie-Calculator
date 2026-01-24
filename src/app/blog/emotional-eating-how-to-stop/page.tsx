import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Emotional Eating: Understanding and Overcoming It',
  description: 'Learn to identify emotional eating triggers and develop healthier coping strategies for long-term weight management success.',
  alternates: {
    canonical: 'https://www.caloriecalculator.uk/blog/emotional-eating-how-to-stop/',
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
              14 Dec 2025
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              7 min read
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Emotional Eating: Understanding and Overcoming It
          </h1>
          <p className="text-xl text-emerald-100 max-w-3xl">
            Learn to identify emotional eating triggers and develop healthier coping strategies.
          </p>
        </div>
      </section>

      <article className="py-12 md:py-16">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto prose">
            <p>
              Emotional eating is one of the biggest obstacles to weight management. It is using food to cope 
              with emotions rather than to satisfy physical hunger. Understanding why it happens is the first 
              step to overcoming it.
            </p>

            <h2>What Is Emotional Eating?</h2>
            <p>
              Emotional eating is consuming food in response to feelings rather than hunger. It typically 
              involves craving specific comfort foods and often leads to overeating and subsequent guilt.
            </p>

            <h2>Physical Hunger vs Emotional Hunger</h2>
            
            <h3>Physical Hunger</h3>
            <ul>
              <li>Develops gradually over time</li>
              <li>Any food will satisfy it</li>
              <li>Stops when you are full</li>
              <li>Does not cause guilt</li>
              <li>Comes from the stomach</li>
              <li>Can wait to be satisfied</li>
            </ul>

            <h3>Emotional Hunger</h3>
            <ul>
              <li>Comes on suddenly</li>
              <li>Craves specific foods (usually comfort foods)</li>
              <li>Does not stop when full</li>
              <li>Often followed by guilt or shame</li>
              <li>Feels like it comes from the head</li>
              <li>Feels urgent and needs immediate satisfaction</li>
            </ul>

            <h2>Common Triggers</h2>
            
            <h3>Negative Emotions</h3>
            <ul>
              <li>Stress and anxiety</li>
              <li>Sadness and depression</li>
              <li>Loneliness and boredom</li>
              <li>Anger and frustration</li>
              <li>Feeling overwhelmed</li>
            </ul>

            <h3>Positive Emotions</h3>
            <ul>
              <li>Celebration</li>
              <li>Reward after achievement</li>
              <li>Social pressure at events</li>
            </ul>

            <h3>Situational Triggers</h3>
            <ul>
              <li>Coming home from work</li>
              <li>Watching television</li>
              <li>Being alone</li>
              <li>Childhood associations with food</li>
            </ul>

            <h2>Why Food Becomes a Coping Mechanism</h2>
            <p>
              Food triggers the release of dopamine, the feel-good neurotransmitter. High-fat and high-sugar 
              foods are particularly effective at this. Over time, the brain learns to crave food when 
              experiencing difficult emotions.
            </p>
            <p>
              Additionally, many of us grew up with food as comfort or reward. Got an injury? Here is a sweet. 
              Did well at school? Let us celebrate with a treat. These associations persist into adulthood.
            </p>

            <h2>Strategies to Overcome Emotional Eating</h2>

            <h3>1. Keep a Food and Mood Diary</h3>
            <p>
              Record what you eat, when, and how you feel before and after. Look for patterns:
            </p>
            <ul>
              <li>What emotions trigger eating?</li>
              <li>What times of day are worst?</li>
              <li>What situations lead to overeating?</li>
            </ul>

            <h3>2. The HALT Check</h3>
            <p>
              Before eating, ask yourself if you are:
            </p>
            <ul>
              <li><strong>H</strong>ungry - physically hungry?</li>
              <li><strong>A</strong>ngry - or frustrated?</li>
              <li><strong>L</strong>onely - or bored?</li>
              <li><strong>T</strong>ired - or exhausted?</li>
            </ul>
            <p>
              If it is not hunger, address the actual need instead.
            </p>

            <h3>3. Find Alternative Coping Strategies</h3>
            <p>
              For stress:
            </p>
            <ul>
              <li>Deep breathing exercises</li>
              <li>Go for a walk</li>
              <li>Call a friend</li>
              <li>Practice yoga or meditation</li>
            </ul>
            <p>
              For boredom:
            </p>
            <ul>
              <li>Start a hobby</li>
              <li>Read a book</li>
              <li>Do a puzzle</li>
              <li>Organise something</li>
            </ul>
            <p>
              For loneliness:
            </p>
            <ul>
              <li>Connect with someone</li>
              <li>Join a club or class</li>
              <li>Volunteer</li>
              <li>Get outside around people</li>
            </ul>

            <h3>4. The 10-Minute Rule</h3>
            <p>
              When a craving hits, wait 10 minutes before acting on it. Cravings often pass. Use this time 
              to drink water, go for a short walk, or practice deep breathing.
            </p>

            <h3>5. Practice Mindful Eating</h3>
            <ul>
              <li>Eat without distractions (no TV, phone)</li>
              <li>Chew slowly and savour food</li>
              <li>Notice textures and flavours</li>
              <li>Check in with hunger levels throughout the meal</li>
            </ul>

            <h3>6. Do Not Restrict Too Much</h3>
            <p>
              Overly restrictive diets often backfire, leading to stronger cravings and binge eating. Allow 
              yourself occasional treats in moderation.
            </p>

            <h3>7. Get Enough Sleep</h3>
            <p>
              Sleep deprivation increases hunger hormones and cravings. Aim for 7-9 hours per night.
            </p>

            <h2>When to Seek Help</h2>
            <p>
              Consider professional support if:
            </p>
            <ul>
              <li>Emotional eating significantly impacts your life</li>
              <li>You feel out of control around food</li>
              <li>You experience extreme guilt or shame</li>
              <li>Eating is your only coping mechanism</li>
              <li>You may have an eating disorder</li>
            </ul>
            <p>
              Your GP can refer you to specialists, and many therapists specialise in disordered eating 
              patterns. Cognitive Behavioural Therapy (CBT) is particularly effective.
            </p>

            <h2>Be Compassionate with Yourself</h2>
            <p>
              Emotional eating is common and human. Beating yourself up only creates more negative emotions 
              that can trigger more eating. Instead:
            </p>
            <ul>
              <li>Acknowledge the slip without judgement</li>
              <li>Understand what triggered it</li>
              <li>Plan how to handle it differently next time</li>
              <li>Move on without punishment</li>
            </ul>

            <h2>The Bottom Line</h2>
            <p>
              Overcoming emotional eating takes time and practice. Start by building awareness of your 
              triggers, develop alternative coping strategies, and be patient with yourself. With 
              persistence, you can break the cycle and develop a healthier relationship with food.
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
