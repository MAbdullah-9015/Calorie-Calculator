import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Home Workout Routines: No Equipment Exercises for Weight Loss',
  description: 'Effective home workout routines requiring no equipment. Perfect for burning calories and building strength at home.',
  alternates: {
    canonical: 'https://www.caloriecalculator.uk/blog/home-workout-routines-no-equipment/',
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
              16 Dec 2025
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              10 min read
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Home Workout Routines: No Equipment Exercises
          </h1>
          <p className="text-xl text-emerald-100 max-w-3xl">
            Effective bodyweight workouts you can do anywhere to burn calories and build strength.
          </p>
        </div>
      </section>

      <article className="py-12 md:py-16">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto prose">
            <p>
              No gym membership? No problem. Some of the most effective exercises for weight loss and 
              fitness require nothing but your own body weight. These routines can be done in your 
              living room, garden, or hotel room, whenever it suits you.
            </p>

            <h2>Benefits of Home Workouts</h2>
            <ul>
              <li><strong>Free:</strong> No gym fees or equipment costs</li>
              <li><strong>Convenient:</strong> Work out any time, no travel required</li>
              <li><strong>Private:</strong> No self-consciousness about others watching</li>
              <li><strong>Efficient:</strong> No waiting for machines</li>
              <li><strong>Weather-proof:</strong> Rain or shine, you can exercise</li>
            </ul>

            <h2>Essential Bodyweight Exercises</h2>

            <h3>Lower Body</h3>

            <h4>Squats</h4>
            <p>
              The king of lower body exercises. Stand with feet shoulder-width apart, push your hips 
              back and lower until thighs are parallel to the floor. Keep your chest up and knees 
              tracking over your toes.
            </p>

            <h4>Lunges</h4>
            <p>
              Step forward with one leg, lowering your hips until both knees are bent at 90 degrees. 
              Push back to start. Alternate legs or do all reps on one side first.
            </p>

            <h4>Glute Bridges</h4>
            <p>
              Lie on your back with knees bent, feet flat on the floor. Push through your heels to 
              lift your hips until your body forms a straight line from shoulders to knees.
            </p>

            <h4>Step-Ups</h4>
            <p>
              Use a sturdy chair or bottom stair. Step up with one foot, bring the other up, then 
              step back down. Great for building single-leg strength.
            </p>

            <h3>Upper Body</h3>

            <h4>Push-Ups</h4>
            <p>
              The classic chest and tricep builder. Start on knees if full push-ups are too challenging. 
              Focus on form, keeping your body in a straight line.
            </p>

            <h4>Tricep Dips</h4>
            <p>
              Use a sturdy chair or sofa. Place hands on the edge, extend legs out, lower your body 
              by bending elbows, then push back up.
            </p>

            <h4>Plank to Push-Up</h4>
            <p>
              Start in a forearm plank. Push up to a full plank position one arm at a time, then 
              lower back down. Works arms, chest, and core.
            </p>

            <h4>Pike Push-Ups</h4>
            <p>
              Start in a downward dog position with hips high. Bend elbows to lower your head 
              towards the floor, then push back up. Targets shoulders.
            </p>

            <h3>Core</h3>

            <h4>Plank</h4>
            <p>
              Hold a push-up position on your forearms or hands. Keep your body straight from head 
              to heels. Aim to increase hold time over weeks.
            </p>

            <h4>Mountain Climbers</h4>
            <p>
              Start in push-up position. Drive one knee towards your chest, then switch legs quickly. 
              Great for core and cardio combined.
            </p>

            <h4>Bicycle Crunches</h4>
            <p>
              Lie on your back with hands behind your head. Bring opposite elbow to knee while 
              extending the other leg. Alternate in a cycling motion.
            </p>

            <h4>Dead Bug</h4>
            <p>
              Lie on your back with arms extended towards ceiling and knees bent at 90 degrees. 
              Lower opposite arm and leg towards the floor while keeping your back pressed down.
            </p>

            <h2>Beginner Full Body Routine</h2>
            <p>
              Do this circuit 2-3 times with 60 seconds rest between rounds.
            </p>
            <ul>
              <li>Squats: 15 reps</li>
              <li>Push-ups (on knees if needed): 10 reps</li>
              <li>Lunges: 10 each leg</li>
              <li>Plank: 20 seconds</li>
              <li>Glute bridges: 15 reps</li>
              <li>Mountain climbers: 20 total</li>
            </ul>
            <p>
              Time: About 20 minutes. Do 3 times per week.
            </p>

            <h2>Intermediate Full Body Routine</h2>
            <p>
              Circuit style, 3-4 rounds with 45 seconds rest.
            </p>
            <ul>
              <li>Jump squats: 15 reps</li>
              <li>Push-ups: 15 reps</li>
              <li>Reverse lunges: 12 each leg</li>
              <li>Tricep dips: 12 reps</li>
              <li>Plank: 45 seconds</li>
              <li>Burpees: 10 reps</li>
              <li>Bicycle crunches: 20 each side</li>
            </ul>
            <p>
              Time: About 30 minutes. Do 3-4 times per week.
            </p>

            <h2>HIIT Cardio Workout</h2>
            <p>
              20 seconds work, 10 seconds rest. Repeat each exercise 4 times before moving on.
            </p>
            <ul>
              <li>Jumping jacks</li>
              <li>High knees</li>
              <li>Burpees</li>
              <li>Mountain climbers</li>
              <li>Squat jumps</li>
              <li>Fast feet</li>
            </ul>
            <p>
              Total time: About 16 minutes. Burns significant calories and boosts metabolism.
            </p>

            <h2>Lower Body Focus</h2>
            <p>
              3 rounds with 60 seconds rest.
            </p>
            <ul>
              <li>Sumo squats: 20 reps</li>
              <li>Walking lunges: 20 steps total</li>
              <li>Single leg glute bridges: 12 each side</li>
              <li>Wall sit: 45 seconds</li>
              <li>Calf raises: 25 reps</li>
              <li>Squat pulses: 20 reps</li>
            </ul>

            <h2>Upper Body Focus</h2>
            <p>
              3 rounds with 60 seconds rest.
            </p>
            <ul>
              <li>Push-ups: 15 reps</li>
              <li>Tricep dips: 15 reps</li>
              <li>Pike push-ups: 10 reps</li>
              <li>Plank shoulder taps: 20 total</li>
              <li>Diamond push-ups: 10 reps</li>
              <li>Arm circles: 30 seconds each direction</li>
            </ul>

            <h2>Tips for Success</h2>

            <h3>Warm Up Properly</h3>
            <p>
              Spend 3-5 minutes warming up with light movement: marching on the spot, arm circles, 
              leg swings. This prevents injury and improves performance.
            </p>

            <h3>Focus on Form</h3>
            <p>
              Quality over quantity. Poor form leads to injury and reduces effectiveness. Watch 
              videos online to learn proper technique.
            </p>

            <h3>Progress Gradually</h3>
            <p>
              Add reps, reduce rest time, or add extra rounds as you get fitter. Aim to progress 
              every 1-2 weeks.
            </p>

            <h3>Stay Consistent</h3>
            <p>
              Three 20-minute sessions per week consistently beats one 60-minute session occasionally. 
              Schedule workouts like appointments.
            </p>

            <h3>Track Your Workouts</h3>
            <p>
              Write down what you did. Seeing progress motivates continued effort.
            </p>

            <h2>Making Progress Without Weights</h2>
            <p>
              To keep challenging yourself:
            </p>
            <ul>
              <li>Slow down the movement (tempo training)</li>
              <li>Add pulses at the hardest point</li>
              <li>Reduce rest periods</li>
              <li>Progress to harder variations</li>
              <li>Add explosive movements (jumps)</li>
              <li>Use single-leg or single-arm versions</li>
            </ul>

            <h2>The Bottom Line</h2>
            <p>
              Home workouts are a legitimate way to lose weight and build fitness. Combined with 
              proper nutrition and a calorie deficit, bodyweight exercises can transform your body 
              without stepping foot in a gym. Start with the beginner routine and progress as you 
              get stronger.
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
