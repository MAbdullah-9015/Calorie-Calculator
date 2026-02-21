export function NHSTipsSection() {
  const tips = [
    'Aim for 0.5-1kg weight loss per week',
    'Eat at least 5 portions of fruit and vegetables daily',
    'Base meals on starchy carbohydrates',
    'Include some dairy or dairy alternatives',
    'Eat beans, pulses, fish, eggs, meat and other protein',
    'Choose unsaturated oils and spreads',
    'Drink 6-8 glasses of water daily',
  ]

  return (
    <section className="section bg-gray-50">
      <div className="container-custom">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 text-center">NHS Healthy Eating Tips</h2>
          
          <ul className="space-y-3">
            {tips.map((tip, index) => (
              <li key={index} className="flex items-start gap-3 p-4 bg-white rounded-lg">
                <span className="w-6 h-6 rounded-full bg-green-100 text-green-700 text-sm font-medium flex items-center justify-center flex-shrink-0">
                  ✓
                </span>
                <span className="text-gray-700">{tip}</span>
              </li>
            ))}
          </ul>
          
          <p className="text-sm text-gray-500 text-center mt-6">
            Source: NHS Eatwell Guide
          </p>
        </div>
      </div>
    </section>
  )
}
