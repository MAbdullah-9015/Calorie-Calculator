import { Check } from 'lucide-react'

const tips = [
  'Aim for 0.5-1kg weight loss per week',
  'Eat at least 5 portions of fruit and vegetables daily',
  'Base meals on starchy carbohydrates',
  'Include dairy or dairy alternatives',
  'Eat beans, pulses, fish, eggs, meat and protein',
  'Choose unsaturated oils and spreads',
  'Drink 6-8 glasses of water daily',
  'Limit foods high in fat, salt and sugar',
]

export function NHSTipsCompact() {
  return (
    <section className="py-8 md:py-10 bg-cursor-canvas-soft">
      <div className="container-custom">
        <h2 className="font-display text-2xl md:text-3xl font-medium text-cursor-ink mb-2 text-center tracking-display-lg">
          NHS healthy eating tips
        </h2>
        <p className="text-sm text-cursor-body mb-6 text-center">Evidence-based guidance for healthy weight management</p>

        <div className="max-w-3xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {tips.map((tip, index) => (
              <div key={index} className="flex items-start gap-2 p-3 rounded-lg bg-cursor-surface-card border border-cursor-hairline">
                <div className="w-5 h-5 rounded-full bg-cursor-surface-strong flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-3 h-3 text-cursor-success" />
                </div>
                <span className="text-sm text-cursor-body">{tip}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-cursor-muted text-center mt-4">
            Source: NHS Eatwell Guide
          </p>
        </div>
      </div>
    </section>
  )
}
