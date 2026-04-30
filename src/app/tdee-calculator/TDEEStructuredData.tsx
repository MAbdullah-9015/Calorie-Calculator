export function TDEEStructuredData() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "TDEE Calculator UK — Total Daily Energy Expenditure Tool",
      "description": "Calculate your Total Daily Energy Expenditure (TDEE) with our free UK calculator. Get accurate calorie targets for weight loss, maintenance, and muscle gain based on your activity level.",
      "url": "https://www.caloriecalculator.uk/tdee-calculator",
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
      "name": "TDEE Calculator UK",
      "applicationCategory": "HealthApplication",
      "operatingSystem": "Web",
      "isAccessibleForFree": true,
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "GBP" },
      "url": "https://www.caloriecalculator.uk/tdee-calculator",
      "description": "Free Total Daily Energy Expenditure calculator with activity multipliers. Calculate maintenance calories and targets for weight loss or muscle gain."
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is a good TDEE for my age and weight?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "There's no universal 'good' TDEE—it varies widely based on your age, gender, weight, height, and activity level. A sedentary woman might have a TDEE of 1,600-1,800 kcal, while an active man could be 2,500-3,000 kcal or higher. What matters is using your personal TDEE to set appropriate calorie targets for your goals."
          }
        },
        {
          "@type": "Question",
          "name": "How accurate is a TDEE calculator?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "TDEE calculators provide estimates based on population averages and are typically accurate within 10-15% for most people. Individual factors like genetics, muscle mass, hormones, and metabolic adaptations can affect your actual TDEE. Use the calculator as a starting point, then adjust based on real-world results over 2-4 weeks."
          }
        },
        {
          "@type": "Question",
          "name": "How do I increase my TDEE?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The most effective way to increase your TDEE is to build muscle mass through strength training, as muscle tissue burns more calories at rest than fat. You can also increase daily movement (walking, taking stairs, standing more), add cardio exercise, or increase workout intensity and frequency."
          }
        },
        {
          "@type": "Question",
          "name": "Should I eat my TDEE to maintain weight?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, eating at your TDEE should maintain your current weight over time. However, weight can fluctuate daily due to water retention, food volume, and hormones. Track your average weight over 2-4 weeks—if it's stable, you're at maintenance."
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
          "name": "TDEE Calculator",
          "item": "https://www.caloriecalculator.uk/tdee-calculator"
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
