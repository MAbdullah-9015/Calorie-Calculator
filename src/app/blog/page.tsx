import { Metadata } from 'next'
import Link from 'next/link'
import { Calendar, Clock, ArrowRight, BookOpen, Newspaper } from 'lucide-react'
import { BlogListingProducts } from '@/components/products/BlogListingProducts'

export const metadata: Metadata = {
  title: 'Nutrition & Weight Loss Blog',
  description: 'Expert articles on nutrition, weight loss, and healthy eating for UK residents. Evidence-based tips aligned with NHS guidelines.',
  alternates: {
    canonical: 'https://www.caloriecalculator.uk/blog/',
  },
}

const blogPosts = [
  {
    slug: 'bmr-vs-tdee-explained',
    title: 'BMR vs TDEE Explained: Understanding Your Calorie Needs',
    excerpt: 'Learn the difference between Basal Metabolic Rate and Total Daily Energy Expenditure, and why both matter for weight management.',
    category: 'Education',
    readTime: '5 min read',
    date: '2026-01-15',
    emoji: '📊',
  },
  {
    slug: 'nhs-12-week-weight-loss-plan',
    title: 'NHS 12-Week Weight Loss Plan: Complete Guide',
    excerpt: 'Everything you need to know about the NHS weight loss plan, including weekly goals, meal ideas, and exercise recommendations.',
    category: 'Weight Loss',
    readTime: '8 min read',
    date: '2026-01-10',
    emoji: '🏥',
  },
  {
    slug: 'low-calorie-shopping-list-uk',
    title: 'Low Calorie Shopping List UK: Budget-Friendly Guide',
    excerpt: 'Your ultimate guide to shopping for low-calorie foods in UK supermarkets without breaking the bank.',
    category: 'Shopping',
    readTime: '6 min read',
    date: '2026-01-05',
    emoji: '🛒',
  },
  {
    slug: 'how-to-count-calories-beginners-guide',
    title: 'How to Count Calories: A Beginners Guide for UK Adults',
    excerpt: 'Everything you need to know about calorie counting, from food labels to portion sizes, tailored for UK foods and lifestyle.',
    category: 'Education',
    readTime: '7 min read',
    date: '2026-01-04',
    emoji: '🔢',
  },
  {
    slug: 'best-low-calorie-meals-under-500',
    title: 'Best Low Calorie Meals Under 500 Calories UK',
    excerpt: 'Delicious and satisfying meal ideas that keep you under 500 calories, using ingredients from UK supermarkets.',
    category: 'Recipes',
    readTime: '6 min read',
    date: '2026-01-03',
    emoji: '🍽️',
  },
  {
    slug: 'protein-calculator-how-much-do-you-need',
    title: 'Protein Calculator: How Much Protein Do You Need Daily?',
    excerpt: 'Calculate your daily protein requirements based on your goals, activity level, and body composition.',
    category: 'Nutrition',
    readTime: '5 min read',
    date: '2026-01-02',
    emoji: '💪',
  },
  {
    slug: 'walking-for-weight-loss-uk-guide',
    title: 'Walking for Weight Loss: Complete UK Guide',
    excerpt: 'How to use walking as an effective weight loss tool, with UK-specific routes, tips, and calorie burn calculations.',
    category: 'Exercise',
    readTime: '6 min read',
    date: '2026-01-01',
    emoji: '🚶',
  },
  {
    slug: 'intermittent-fasting-uk-beginners-guide',
    title: 'Intermittent Fasting UK: Complete Beginners Guide',
    excerpt: 'Everything UK residents need to know about intermittent fasting, including NHS guidance and meal timing.',
    category: 'Diet Plans',
    readTime: '8 min read',
    date: '2025-12-30',
    emoji: '⏰',
  },
  {
    slug: 'healthy-breakfast-ideas-under-300-calories',
    title: 'Healthy Breakfast Ideas Under 300 Calories UK',
    excerpt: 'Start your day right with these delicious, nutritious breakfast options that won\'t break your calorie budget.',
    category: 'Recipes',
    readTime: '5 min read',
    date: '2025-12-28',
    emoji: '🥣',
  },
  {
    slug: 'calorie-deficit-explained',
    title: 'Calorie Deficit Explained: The Science of Weight Loss',
    excerpt: 'Understand how calorie deficits work and learn to create a sustainable deficit for healthy weight loss.',
    category: 'Education',
    readTime: '6 min read',
    date: '2025-12-26',
    emoji: '📉',
  },
  {
    slug: 'meal-prep-guide-uk-weight-loss',
    title: 'Meal Prep Guide UK: Save Time and Lose Weight',
    excerpt: 'Master meal prepping with this comprehensive UK guide featuring budget-friendly recipes and storage tips.',
    category: 'Meal Planning',
    readTime: '7 min read',
    date: '2025-12-24',
    emoji: '📦',
  },
  {
    slug: 'best-weight-loss-apps-uk',
    title: 'Best Weight Loss Apps UK 2026: Free and Paid Options',
    excerpt: 'Compare the top calorie counting and weight loss apps available in the UK, including free alternatives.',
    category: 'Reviews',
    readTime: '8 min read',
    date: '2025-12-22',
    emoji: '📱',
  },
  {
    slug: 'understanding-food-labels-uk',
    title: 'Understanding Food Labels UK: Traffic Light System Explained',
    excerpt: 'Learn to decode UK food labels, understand the traffic light system, and make healthier choices at the supermarket.',
    category: 'Education',
    readTime: '5 min read',
    date: '2025-12-20',
    emoji: '🏷️',
  },
  {
    slug: 'healthy-snacks-under-100-calories',
    title: 'Healthy Snacks Under 100 Calories UK: 30+ Ideas',
    excerpt: 'Satisfy your cravings without derailing your diet with these delicious low-calorie snack options.',
    category: 'Recipes',
    readTime: '5 min read',
    date: '2025-12-18',
    emoji: '🍎',
  },
  {
    slug: 'how-exercise-affects-calorie-needs',
    title: 'How Exercise Affects Your Daily Calorie Needs',
    excerpt: 'Understand the relationship between physical activity and calorie requirements for optimal weight management.',
    category: 'Exercise',
    readTime: '6 min read',
    date: '2025-12-16',
    emoji: '🏃',
  },
  {
    slug: 'emotional-eating-how-to-stop',
    title: 'Emotional Eating: Understanding and Overcoming It',
    excerpt: 'Learn to identify emotional eating triggers and develop healthier coping strategies for long-term success.',
    category: 'Psychology',
    readTime: '7 min read',
    date: '2025-12-14',
    emoji: '🧠',
  },
  {
    slug: 'metabolism-myths-debunked',
    title: 'Metabolism Myths Debunked: What Science Really Says',
    excerpt: 'Separate fact from fiction about metabolism, including common myths about "metabolic damage" and "starvation mode".',
    category: 'Education',
    readTime: '6 min read',
    date: '2025-12-12',
    emoji: '🔬',
  },
  {
    slug: 'healthy-lunch-ideas-for-work-uk',
    title: 'Healthy Lunch Ideas for Work UK: Quick and Easy',
    excerpt: 'Packable, delicious lunch ideas perfect for the office that keep calories in check and energy levels high.',
    category: 'Recipes',
    readTime: '5 min read',
    date: '2025-12-10',
    emoji: '🥗',
  },
  {
    slug: 'weight-loss-plateaus-how-to-break-through',
    title: 'Weight Loss Plateaus: How to Break Through',
    excerpt: 'Understand why weight loss stalls happen and learn evidence-based strategies to get back on track.',
    category: 'Weight Loss',
    readTime: '6 min read',
    date: '2025-12-08',
    emoji: '⚡',
  },
  {
    slug: 'sugar-free-diet-uk-guide',
    title: 'Sugar Free Diet UK: Complete Guide to Cutting Sugar',
    excerpt: 'Reduce your sugar intake with this practical guide covering UK food swaps and hidden sugar sources.',
    category: 'Diet Plans',
    readTime: '7 min read',
    date: '2025-12-06',
    emoji: '🚫',
  },
  {
    slug: 'body-fat-percentage-what-is-healthy',
    title: 'Body Fat Percentage: What Is Healthy for Your Age?',
    excerpt: 'Understand healthy body fat ranges for men and women at different ages, plus how to measure yours accurately.',
    category: 'Health',
    readTime: '5 min read',
    date: '2025-12-04',
    emoji: '📏',
  },
  {
    slug: 'high-protein-low-calorie-foods-uk',
    title: 'High Protein Low Calorie Foods UK: Complete List',
    excerpt: 'The ultimate guide to protein-rich foods that won\'t blow your calorie budget, available in UK supermarkets.',
    category: 'Nutrition',
    readTime: '6 min read',
    date: '2025-12-02',
    emoji: '🥩',
  },
  {
    slug: 'home-workout-routines-no-equipment',
    title: 'Home Workout Routines: No Equipment Needed',
    excerpt: 'Effective exercises you can do at home to burn calories and build strength without any gym equipment.',
    category: 'Exercise',
    readTime: '7 min read',
    date: '2025-11-30',
    emoji: '🏠',
  },
  {
    slug: 'mindful-eating-techniques',
    title: 'Mindful Eating Techniques for Weight Loss',
    excerpt: 'Learn mindful eating practices that help you enjoy food more while naturally reducing calorie intake.',
    category: 'Psychology',
    readTime: '5 min read',
    date: '2025-11-28',
    emoji: '🧘',
  },
  {
    slug: 'vegetarian-weight-loss-meal-plan-uk',
    title: 'Vegetarian Weight Loss Meal Plan UK: 7 Day Guide',
    excerpt: 'A complete weekly meal plan for vegetarians looking to lose weight, with UK-friendly ingredients.',
    category: 'Meal Planning',
    readTime: '8 min read',
    date: '2025-11-26',
    emoji: '🥬',
  },
  {
    slug: 'water-intake-calculator-how-much-to-drink',
    title: 'Water Intake Calculator: How Much Should You Drink Daily?',
    excerpt: 'Calculate your optimal daily water intake and learn how hydration affects weight loss and overall health.',
    category: 'Health',
    readTime: '5 min read',
    date: '2025-11-24',
    emoji: '💧',
  },
  {
    slug: 'alcohol-and-weight-loss-uk-guide',
    title: 'Alcohol and Weight Loss: What You Need to Know',
    excerpt: 'Understand how alcohol affects your weight loss goals and learn strategies for moderate drinking.',
    category: 'Nutrition',
    readTime: '6 min read',
    date: '2025-11-22',
    emoji: '🍷',
  },
  {
    slug: 'quick-healthy-dinner-recipes-under-30-minutes',
    title: 'Quick Healthy Dinner Recipes Under 30 Minutes UK',
    excerpt: 'Fast, nutritious dinner ideas for busy weeknights that keep calories under control.',
    category: 'Recipes',
    readTime: '6 min read',
    date: '2025-11-20',
    emoji: '⏱️',
  },
  {
    slug: 'tracking-macros-beginners-guide',
    title: 'Tracking Macros: A Beginners Guide to IIFYM',
    excerpt: 'Learn the basics of tracking macronutrients and whether If It Fits Your Macros is right for you.',
    category: 'Education',
    readTime: '7 min read',
    date: '2025-11-18',
    emoji: '📊',
  },
  {
    slug: 'weight-loss-after-40-uk-guide',
    title: 'Weight Loss After 40: Complete UK Guide',
    excerpt: 'Age-specific advice for losing weight in your 40s, 50s, and beyond, including hormonal considerations.',
    category: 'Health',
    readTime: '8 min read',
    date: '2025-11-16',
    emoji: '🎂',
  },
]

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero">
        <div className="container-custom text-center relative z-10">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-sm rounded-2xl mb-6">
            <Newspaper className="w-10 h-10 text-white" />
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/90 text-sm font-medium mb-6">
            <BookOpen className="w-4 h-4" />
            {blogPosts.length} Expert Articles
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
            Nutrition & Weight Loss Blog
          </h1>
          <p className="text-xl md:text-2xl text-emerald-100 max-w-3xl mx-auto leading-relaxed">
            Expert articles on nutrition, weight loss, and healthy eating for UK residents. 
            Evidence-based tips aligned with NHS guidelines.
          </p>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="section bg-slate-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="grid gap-6">
              {blogPosts.map((post, index) => (
                <div key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group card p-6 md:p-8 card-hover flex flex-col md:flex-row gap-6"
                  >
                  {/* Emoji/Image */}
                  <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl gradient-primary flex items-center justify-center text-3xl md:text-4xl flex-shrink-0">
                    {post.emoji}
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <span className="badge-primary">{post.category}</span>
                      <span className="text-sm text-slate-500 flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(post.date).toLocaleDateString('en-GB', { 
                          day: 'numeric', 
                          month: 'short', 
                          year: 'numeric' 
                        })}
                      </span>
                      <span className="text-sm text-slate-500 flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {post.readTime}
                      </span>
                    </div>
                    
                    <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-2 group-hover:text-primary-600 transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-slate-600 mb-4">
                      {post.excerpt}
                    </p>
                    
                    <span className="inline-flex items-center gap-2 text-primary-600 font-semibold group-hover:gap-3 transition-all">
                      Read article
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
                {/* Show product recommendations after the 4th blog post */}
                {index === 3 && (
                  <div className="mt-6">
                    <BlogListingProducts />
                  </div>
                )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="container-custom text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
            Ready to Calculate Your Calories?
          </h2>
          <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
            Use our free NHS-aligned calorie calculator to find your personalised daily targets.
          </p>
          <Link href="/#calculator" className="btn-primary">
            Try Our Calculator
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  )
}
