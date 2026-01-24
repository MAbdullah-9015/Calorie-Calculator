export function StructuredData() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "CalorieCalculator.uk",
      "url": "https://www.caloriecalculator.uk/",
      "logo": "https://www.caloriecalculator.uk/logo.png",
      "sameAs": ["https://www.nhs.uk/live-well/eat-well/"]
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "url": "https://www.caloriecalculator.uk/",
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
      "url": "https://www.caloriecalculator.uk/",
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
      }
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
            "text": "The NHS recommends a daily deficit of 600 calories for sustainable weight loss. For the average UK man, this is approx 1,900 kcal; for women, 1,400 kcal. However, individual needs vary based on activity level and body composition."
          }
        },
        {
          "@type": "Question",
          "name": "What is BMR (Basal Metabolic Rate)?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "BMR is the number of calories your body burns at complete rest to maintain vital functions like breathing and circulation. It accounts for 60-75% of your daily calorie expenditure."
          }
        },
        {
          "@type": "Question",
          "name": "What is TDEE (Total Daily Energy Expenditure)?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "TDEE is your BMR plus all calories burned through daily activities, exercise, and digestion. It represents the total calories you burn each day and is the key number for weight management."
          }
        },
        {
          "@type": "Question",
          "name": "Which BMR formulas are included?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Our calculator includes Mifflin–St Jeor (Default and Recommended), Revised Harris–Benedict, and Katch–McArdle formulas."
          }
        },
        {
          "@type": "Question",
          "name": "Is 1200 calories a day enough?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "1,200 calories per day is generally considered the minimum for women and should not be sustained long-term without medical supervision. The NHS recommends a more moderate deficit of 600 calories below your maintenance level."
          }
        },
        {
          "@type": "Question",
          "name": "How quickly should I lose weight?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The NHS recommends losing 0.5kg to 1kg per week. This is achieved with a daily deficit of about 500-600 calories and is sustainable long-term."
          }
        },
        {
          "@type": "Question",
          "name": "What is zigzag calorie cycling?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Zigzag cycling alternates between higher and lower calorie days while keeping your weekly average the same. It can help with diet adherence and training performance."
          }
        },
        {
          "@type": "Question",
          "name": "How is this different from US calorie calculators?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "This tool is specifically designed for the UK, offering input options for Stones & Pounds, defaulting to Metric, and utilizing NHS-recommended calorie deficits (600kcal) rather than generic US percentages."
          }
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
