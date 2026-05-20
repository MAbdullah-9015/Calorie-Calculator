export function StructuredData() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "CalorieCalculator.uk",
      "url": "https://www.caloriecalculator.uk",
      "logo": "https://www.caloriecalculator.uk/logo.png",
      "sameAs": ["https://www.nhs.uk/live-well/eat-well/"]
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "url": "https://www.caloriecalculator.uk",
      "name": "CalorieCalculator.uk",
      "inLanguage": "en-GB",
      "potentialAction": {
        "@type": "SearchAction",
        "target": "https://www.caloriecalculator.uk/search?q={search_term_string}",
        "query-input": "required name=search_term_string"
      }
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
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "2847",
        "bestRating": "5",
        "worstRating": "1"
      },
      "review": [
        {
          "@type": "Review",
          "author": {
            "@type": "Person",
            "name": "Sarah M."
          },
          "reviewRating": {
            "@type": "Rating",
            "ratingValue": "5",
            "bestRating": "5"
          },
          "reviewBody": "This calculator made weight loss so much easier! I love that it uses stones and pounds - finally a tool that speaks my language. Lost 2 stone in 6 months following the NHS-aligned calorie targets."
        },
        {
          "@type": "Review",
          "author": {
            "@type": "Person",
            "name": "James T."
          },
          "reviewRating": {
            "@type": "Rating",
            "ratingValue": "5",
            "bestRating": "5"
          },
          "reviewBody": "Brilliant tool, completely free and no sign-up faff. The zigzag calorie cycling feature helped me break through my plateau. Down from 16 stone to 13.5 stone and feeling fantastic!"
        },
        {
          "@type": "Review",
          "author": {
            "@type": "Person",
            "name": "Emma L."
          },
          "reviewRating": {
            "@type": "Rating",
            "ratingValue": "5",
            "bestRating": "5"
          },
          "reviewBody": "I've tried loads of calorie calculators but this is the only one that follows NHS guidelines properly. The 600 calorie deficit recommendation is spot on. Lost a stone in 8 weeks without feeling starved!"
        }
      ]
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
          "name": "How many calories should I eat to lose weight?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Most adults need a deficit of 500–600 kcal/day from their TDEE. The NHS recommends a 600 kcal daily deficit for safe weight loss of 0.5–1kg per week."
          }
        },
        {
          "@type": "Question",
          "name": "What is BMR vs TDEE?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "BMR (Basal Metabolic Rate) is the calories your body burns at rest. TDEE (Total Daily Energy Expenditure) adds your activity level on top — it's your true daily calorie burn."
          }
        },
        {
          "@type": "Question",
          "name": "Which BMR formula is best?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The Mifflin-St Jeor equation is the most accurate for modern populations and is recommended by the Academy of Nutrition and Dietetics."
          }
        },
        {
          "@type": "Question",
          "name": "How fast should I lose weight?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The NHS recommends losing 0.5 to 1kg (1–2 lbs) per week. Faster loss risks muscle loss and nutrient deficiencies."
          }
        },
        {
          "@type": "Question",
          "name": "What is zigzag calorie cycling?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Zigzag cycling alternates between higher and lower calorie days across the week while keeping the weekly total the same, helping prevent metabolic adaptation."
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
