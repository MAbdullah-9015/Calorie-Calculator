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
    <section className="section bg-brand-light-surface">
      <div className="container-custom">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-display text-4xl md:text-5xl font-black leading-[0.9] text-brand-near-black mb-6 text-center">NHS Healthy Eating Tips</h2>
          
          <ul className="space-y-3">
            {tips.map((tip, index) => (
              <li key={index} className="card flex items-start gap-3 p-4">
                <span className="w-6 h-6 rounded-pill bg-brand-wise-green text-brand-dark-green text-sm font-medium flex items-center justify-center flex-shrink-0">
                  ✓
                </span>
                <span className="text-brand-warm-dark">{tip}</span>
              </li>
            ))}
          </ul>
          
          <p className="text-sm text-brand-gray text-center mt-6">
            Source: NHS Eatwell Guide
          </p>
        </div>
      </div>
    </section>
  )
}
