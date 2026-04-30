export function BMRStructuredData() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Free BMR Calculator UK — Basal Metabolic Rate Tool",
      "description": "Calculate your Basal Metabolic Rate (BMR) with our free UK calculator using the Mifflin-St Jeor formula.",
      "url": "https://www.caloriecalculator.uk/bmr-calculator",
      "inLanguage": "en-GB",
      "isPartOf": {
        "@type": "WebSite",
        "name": "CalorieCalculator.uk",
        "url": "https://www.caloriecalculator.uk/"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": "BMR Calculator UK",
      "applicationCategory": "HealthApplication",
      "operatingSystem": "Web",
      "isAccessibleForFree": true,
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "GBP" },
      "url": "https://www.caloriecalculator.uk/bmr-calculator",
      "description": "Free Basal Metabolic Rate calculator using the Mifflin-St Jeor formula. Supports UK Stones/Pounds, Metric, and US units."
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is a good BMR for my age?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "There's no single 'good' BMR—it varies based on your gender, age, height, and weight. Generally, men have higher BMRs than women due to greater muscle mass. A typical BMR ranges from 1,200–2,000 kcal/day for women and 1,500–2,400 kcal/day for men. What matters most is using your personal BMR to set appropriate calorie targets."
          }
        },
        {
          "@type": "Question",
          "name": "Does BMR decrease with age?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, BMR naturally declines with age, typically by about 1–2% per decade after age 20. This happens because we tend to lose muscle mass and gain fat as we age. Maintaining an active lifestyle and strength training can help preserve muscle mass and keep your BMR higher for longer."
          }
        },
        {
          "@type": "Question",
          "name": "What's the difference between BMR and TDEE?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "BMR is your resting calorie burn, whilst TDEE (Total Daily Energy Expenditure) includes all calories burned through daily activities, exercise, and digestion. TDEE = BMR × Activity Level. For weight management, you should base your calorie targets on TDEE, not BMR."
          }
        },
        {
          "@type": "Question",
          "name": "Can I eat at my BMR to lose weight?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Eating at your BMR would create a significant calorie deficit since you burn additional calories through daily activities. However, the NHS recommends a more moderate approach: eating 500–600 calories below your TDEE (not BMR) for sustainable weight loss of 0.5–1kg per week."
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
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "BMR Calculator",
          "item": "https://www.caloriecalculator.uk/bmr-calculator"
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
