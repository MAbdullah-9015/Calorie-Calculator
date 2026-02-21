export function NHSTipsSection() {
  const tips = [
    { text: 'Aim for 0.5-1kg weight loss per week', emoji: '🎯' },
    { text: 'Eat at least 5 portions of fruit and vegetables daily', emoji: '🥗' },
    { text: 'Base meals on starchy carbohydrates', emoji: '🍞' },
    { text: 'Include some dairy or dairy alternatives', emoji: '🧀' },
    { text: 'Eat beans, pulses, fish, eggs, meat and other protein', emoji: '🥩' },
    { text: 'Choose unsaturated oils and spreads', emoji: '🫒' },
    { text: 'Drink 6-8 glasses of water daily', emoji: '💧' },
  ]

  return (
    <section className="section bg-lime-100/50">
      <div className="container-custom">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-lime-200 rounded-full text-sm font-semibold text-lime-800 mb-4">
              🏛️ NHS Guidelines
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-charcoal-900">Healthy Eating Tips</h2>
          </div>
          
          <ul className="space-y-3">
            {tips.map((tip, index) => (
              <li key={index} className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-lime-200 hover:border-lime-300 transition-colors">
                <span className="w-10 h-10 rounded-full bg-lime-100 text-lg flex items-center justify-center flex-shrink-0">
                  {tip.emoji}
                </span>
                <span className="text-charcoal-700 font-medium">{tip.text}</span>
              </li>
            ))}
          </ul>
          
          <p className="text-sm text-charcoal-500 text-center mt-6">
            Source: NHS Eatwell Guide
          </p>
        </div>
      </div>
    </section>
  )
}
