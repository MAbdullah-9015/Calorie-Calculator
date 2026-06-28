import Link from 'next/link'

export function CalorieGuideSection() {
  return (
    <section className="py-10 md:py-14 bg-cursor-canvas">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-normal text-cursor-ink mb-2 text-center tracking-display-lg">
            Understanding Calories and Weight Management
          </h2>
          <p className="text-sm text-cursor-body mb-8 text-center">
            A comprehensive guide to calorie calculation, weight loss science, and NHS recommendations
          </p>

          <div className="prose">
            <h2>What Are Calories and Why Do They Matter?</h2>
            <p>
              A calorie (technically a kilocalorie, or kcal) is a unit of energy. Your body needs energy to perform every function — from breathing and circulating blood to walking and thinking. The calories you consume from food and drink provide this energy.
            </p>
            <p>
              When you consume more calories than your body uses, the excess is stored as body fat. When you consume fewer calories than you need, your body draws on stored fat for energy, resulting in weight loss. This fundamental principle — known as energy balance — is the basis of all weight management.
            </p>

            <h2>How Many Calories Do You Need Per Day?</h2>
            <p>
              Your daily calorie needs depend on several factors: your age, biological sex, height, weight, and how physically active you are. According to NHS guidelines:
            </p>
            <ul>
              <li><strong>Women</strong> generally need around 2,000 kcal per day to maintain their weight</li>
              <li><strong>Men</strong> generally need around 2,500 kcal per day to maintain their weight</li>
            </ul>
            <p>
              However, these are broad averages. A 25-year-old active man needs significantly more calories than a 65-year-old sedentary man. That&apos;s why calculating your personal TDEE (Total Daily Energy Expenditure) gives you a much more accurate picture than generic guidelines.
            </p>

            <h2>BMR vs TDEE: Understanding the Difference</h2>
            <p>
              <strong>Basal Metabolic Rate (BMR)</strong> is the number of calories your body burns at complete rest — the energy needed just to keep your organs functioning, your heart beating, and your lungs breathing. For most people, BMR accounts for 60–75% of total daily calorie expenditure.
            </p>
            <p>
              <strong>Total Daily Energy Expenditure (TDEE)</strong> is your BMR multiplied by an activity factor. It represents the total calories you burn in a day including all movement, exercise, and the thermic effect of food (energy used to digest what you eat).
            </p>
            <p>
              Your TDEE is the number that matters most for weight management. Eat below it to lose weight, at it to maintain, or above it to gain weight.
            </p>

            <h2>The NHS Approach to Safe Weight Loss</h2>
            <p>
              The NHS recommends a calorie deficit of approximately 600 kcal per day below your TDEE. This typically produces a safe, sustainable weight loss of 0.5–1 kg (1–2 lbs) per week. At this rate:
            </p>
            <ul>
              <li>You preserve lean muscle mass rather than losing it</li>
              <li>You get adequate nutrition from a varied diet</li>
              <li>You develop sustainable eating habits rather than crash-dieting</li>
              <li>You avoid the metabolic slowdown associated with very low calorie diets</li>
            </ul>
            <p>
              The NHS advises against consuming fewer than 1,400 kcal/day for women or 1,900 kcal/day for men without medical supervision. Very low calorie diets (VLCDs) of 800 kcal/day or less should only be followed under clinical guidance, typically for patients with a BMI over 30 who have not responded to other interventions.
            </p>

            <h2>Activity Levels and Calorie Multipliers</h2>
            <p>
              Your activity level significantly affects how many calories you burn. The standard activity multipliers used in our calculator are:
            </p>
            <ul>
              <li><strong>Sedentary (×1.2)</strong> — Desk job, little or no exercise</li>
              <li><strong>Lightly Active (×1.375)</strong> — Light exercise 1–3 days per week</li>
              <li><strong>Moderately Active (×1.55)</strong> — Moderate exercise 3–5 days per week</li>
              <li><strong>Very Active (×1.725)</strong> — Hard exercise 6–7 days per week</li>
              <li><strong>Extra Active (×1.9)</strong> — Very hard exercise, physical job, or training twice daily</li>
            </ul>
            <p>
              Most UK adults with office jobs fall into the &quot;Sedentary&quot; or &quot;Lightly Active&quot; category. Be honest with your assessment — overestimating activity level is one of the most common reasons calorie calculators give inaccurate results.
            </p>

            <h2>Why We Recommend the Mifflin-St Jeor Formula</h2>
            <p>
              Our calculator defaults to the Mifflin-St Jeor equation (1990) because research consistently shows it is the most accurate formula for predicting resting metabolic rate in the general population. A systematic review published in the Journal of the American Dietetic Association found that Mifflin-St Jeor predicted measured RMR within 10% for more non-obese and obese individuals than other equations.
            </p>
            <p>
              We also offer the Harris-Benedict equation (originally 1919, revised by Roza and Shizgal in 1984) and the Katch-McArdle formula for users who know their body fat percentage. The Katch-McArdle formula can be more accurate for athletic individuals with higher muscle mass, as it accounts for lean body mass directly.
            </p>
          </div>

          <div className="mt-8 p-4 bg-cursor-canvas-soft rounded-lg border border-cursor-hairline">
            <p className="text-xs text-cursor-muted leading-relaxed">
              <strong className="text-cursor-ink">Sources:</strong> NHS Weight Loss Plan (nhs.uk), Mifflin MD et al. &quot;A new predictive equation for resting energy expenditure in healthy individuals&quot; (1990), Frankenfield D et al. &quot;Comparison of predictive equations for resting metabolic rate&quot; (2005), NICE Guidelines CG189 — Obesity: identification, assessment and management.
            </p>
          </div>

          <div className="mt-6 text-center">
            <p className="text-sm text-cursor-body mb-3">
              Want to learn more about specific topics?
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <Link href="/bmr-calculator" className="btn-secondary text-xs">
                BMR Calculator
              </Link>
              <Link href="/tdee-calculator" className="btn-secondary text-xs">
                TDEE Calculator
              </Link>
              <Link href="/calorie-deficit-calculator" className="btn-secondary text-xs">
                Calorie Deficit Calculator
              </Link>
              <Link href="/blog" className="btn-secondary text-xs">
                Read Our Blog
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
