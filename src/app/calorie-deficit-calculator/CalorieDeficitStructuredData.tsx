export function CalorieDeficitStructuredData() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Calorie Deficit Calculator UK — NHS-Aligned Weight Loss Tool",
      "description": "Calculate your calorie deficit for safe weight loss using NHS guidelines. Free UK calculator showing maintenance calories, daily intake targets, and estimated time to reach your goal.",
      "url": "https://www.caloriecalculator.uk/calorie-deficit-calculator",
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
      "name": "Calorie Deficit Calculator UK",
      "applicationCategory": "HealthApplication",
      "operatingSystem": "Web",
      "isAccessibleForFree": true,
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "GBP" },
      "url": "https://www.caloriecalculator.uk/calorie-deficit-calculator",
      "description": "Free calorie deficit calculator using NHS guidelines. Calculate maintenance calories, daily intake targets, and time to reach your weight loss goal."
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How do I calculate my calorie deficit?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "First, calculate your TDEE (Total Daily Energy Expenditure)—the number of calories you burn each day including activity. Then subtract your desired deficit (typically 500–600 calories for safe weight loss). The result is your daily calorie target. Our calculator does this automatically based on your age, gender, height, weight, and activity level."
          }
        },
        {
          "@type": "Question",
          "name": "Is a 500 or 1000 calorie deficit better?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A 500–600 calorie deficit (NHS recommended) is generally better for most people. It results in 0.5–1kg loss per week, which is sustainable and preserves muscle mass. A 1,000 calorie deficit can work for those with significant weight to lose, but it's harder to maintain and increases the risk of muscle loss, fatigue, and nutritional deficiencies."
          }
        },
        {
          "@type": "Question",
          "name": "How long does it take to see results from a calorie deficit?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Most people notice changes on the scale within 1–2 weeks of maintaining a consistent calorie deficit. However, visible body composition changes typically take 4–6 weeks. Remember that weight fluctuates daily due to water retention, so focus on the overall trend rather than day-to-day changes."
          }
        },
        {
          "@type": "Question",
          "name": "Can I eat more on days I exercise?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, if you do significant exercise beyond your normal activity level, you can eat back some of those calories (typically 50–75% to account for overestimation). However, our calculator already factors in your general activity level, so only add extra calories for workouts that are above and beyond your usual routine."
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
          "name": "Calorie Deficit Calculator",
          "item": "https://www.caloriecalculator.uk/calorie-deficit-calculator"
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
