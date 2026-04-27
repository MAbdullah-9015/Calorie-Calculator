import { Scale, Heart, Sparkles, Target, Clock, ShieldCheck } from 'lucide-react'

const features = [
  {
    icon: Scale,
    title: 'UK Units Support',
    description: 'Enter weight in Stones & Pounds or Metric.',
  },
  {
    icon: Heart,
    title: 'NHS Aligned',
    description: 'Uses NHS recommended 600 kcal deficit.',
  },
  {
    icon: Sparkles,
    title: 'Multiple Formulas',
    description: 'Mifflin-St Jeor, Harris-Benedict, Katch-McArdle.',
  },
  {
    icon: Target,
    title: 'Accurate Results',
    description: 'Precise BMR and TDEE calculations.',
  },
  {
    icon: Clock,
    title: 'Zigzag Cycling',
    description: 'Alternate calorie days for better adherence.',
  },
  {
    icon: ShieldCheck,
    title: '100% Free',
    description: 'No sign-up or hidden fees.',
  },
]

export function FeaturesSection() {
  return (
    <section className="section bg-brand-canvas">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display text-4xl md:text-5xl font-black leading-[0.9] text-brand-near-black mb-3">
            Why Use Our Calculator?
          </h2>
          <p className="text-brand-warm-dark">
            Built specifically for UK users with NHS guidelines in mind.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div key={index} className="card card-hover p-6">
                <div className="w-10 h-10 rounded-pill bg-brand-light-mint flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-brand-dark-green" />
                </div>
                <h3 className="font-semibold text-brand-near-black mb-2">{feature.title}</h3>
                <p className="text-sm text-brand-warm-dark">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
