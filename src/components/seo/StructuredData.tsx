export function StructuredData() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "CalorieCalculator.uk",
      "url": "https://www.caloriecalculator.uk",
      "logo": "https://www.caloriecalculator.uk/icon-512.png",
      "sameAs": ["https://www.nhs.uk/live-well/eat-well/"]
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "url": "https://www.caloriecalculator.uk",
      "name": "CalorieCalculator.uk",
      "inLanguage": "en-GB"
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": "Calorie Calculator UK",
      "applicationCategory": "HealthApplication",
      "operatingSystem": "Web",
      "isAccessibleForFree": true,
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "GBP" },
      "url": "https://www.caloriecalculator.uk",
      "featureList": "UK Stones and Pounds input, NHS Eatwell Guide alignment, Zigzag Calorie Cycling, Mifflin-St Jeor Formula, BMR Calculator, TDEE Calculator",
      "isBasedOn": {
        "@type": "CreativeWork",
        "name": "NHS Weight Loss Plan",
        "url": "https://www.nhs.uk/live-well/healthy-weight/managing-your-weight/lose-weight-getting-started/"
      },
      "datePublished": "2024-01-15",
      "dateModified": "2026-06-01"
    },
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "Calorie Calculator UK",
      "url": "https://www.caloriecalculator.uk",
      "applicationCategory": "HealthApplication",
      "operatingSystem": "Web",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "GBP"
      },
      "description": "Free UK calorie calculator using NHS guidelines. Calculates BMR and TDEE in stones/pounds or metric.",
      "inLanguage": "en-GB"
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How many calories should I eat to lose weight in the UK?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The NHS recommends a deficit of about 600 calories per day below your maintenance level. For most men, this means around 1,900 kcal/day, and for women about 1,400 kcal/day. Use our calculator for your personalised target based on your age, height, weight, and activity level."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between BMR and TDEE?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "BMR (Basal Metabolic Rate) is the number of calories your body burns at complete rest just to maintain vital functions. TDEE (Total Daily Energy Expenditure) is your BMR multiplied by your activity level, representing your total daily calorie burn. Always use TDEE for weight management goals."
          }
        },
        {
          "@type": "Question",
          "name": "Which BMR formula should I use?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Mifflin-St Jeor is the most accurate for the general population and is our recommended default. Use Harris-Benedict if you prefer the classic approach. Choose Katch-McArdle only if you know your body fat percentage accurately, as it accounts for lean body mass."
          }
        },
        {
          "@type": "Question",
          "name": "Is it safe to eat 1200 calories a day?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The NHS advises against going below 1,200 kcal/day for women and 1,500 kcal/day for men without medical supervision. Very low calorie diets can lead to nutrient deficiencies and muscle loss. Always aim for a moderate, sustainable deficit of 500-600 calories per day."
          }
        },
        {
          "@type": "Question",
          "name": "How do I use stones and pounds in the calculator?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Select \"UK (St/Lbs)\" from the unit tabs. You can then enter your weight in stones and pounds separately. For example, if you weigh 11 stone 7 pounds, enter 11 in the stones field and 7 in the pounds field. The calculator will handle the conversion automatically."
          }
        },
        {
          "@type": "Question",
          "name": "What are maintenance calories?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Maintenance calories are the number of calories you need to eat each day to maintain your current weight. This is your TDEE. Eat less than this to lose weight, or more to gain weight. Our calculator shows your maintenance level along with weight loss and gain targets."
          }
        },
        {
          "@type": "Question",
          "name": "How fast should I lose weight according to NHS guidelines?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The NHS recommends losing 0.5 to 1kg (1 to 2 pounds) per week for safe, sustainable weight loss. This requires a daily calorie deficit of approximately 500-600 calories. Faster weight loss can lead to muscle loss and is harder to maintain long-term."
          }
        },
        {
          "@type": "Question",
          "name": "What is zigzag calorie cycling?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Zigzag calorie cycling alternates between higher and lower calorie days while maintaining the same weekly average. For example, eating 1,800 calories some days and 1,400 on others instead of 1,600 every day. This can help with diet adherence and may prevent metabolic adaptation."
          }
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "How to Calculate Your Daily Calorie Needs",
      "description": "Three simple steps to calculate your personalized calorie plan using our NHS-aligned calculator.",
      "totalTime": "PT2M",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Enter Your Details",
          "text": "Input your age, gender, height, and weight. You can use Stones/Pounds, Metric (kg/cm), or US units (lbs/inches).",
          "url": "https://www.caloriecalculator.uk/#calculator"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Select Activity Level",
          "text": "Choose your activity level from sedentary to very active. This helps calculate your Total Daily Energy Expenditure (TDEE).",
          "url": "https://www.caloriecalculator.uk/#calculator"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Get Your Results",
          "text": "Instantly receive your BMR, TDEE, and personalized calorie targets for weight loss, maintenance, or gain based on NHS guidelines.",
          "url": "https://www.caloriecalculator.uk/#calculator"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.caloriecalculator.uk/"
        }
      ]
    }
  ]

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}
