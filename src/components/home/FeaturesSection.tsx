import { Scale, Heart, Sparkles, Target, Clock, ShieldCheck } from 'lucide-react'

const features = [
  {
    icon: Scale,
    title: 'UK Units Support',
    description: 'Enter weight in Stones & Pounds or Metric.',
    color: 'bg-lavender-100 text-lavender-600',
    iconBg: 'bg-lavender-200',
  },
  {
    icon: Heart,
    title: 'NHS Aligned',
    description: 'Uses NHS recommended 600 kcal deficit.',
    color: 'bg-coral-100 text-coral-600',
    iconBg: 'bg-coral-200',
  },
  {
    icon: Sparkles,
    title: 'Multiple Formulas',
    description: 'Mifflin-St Jeor, Harris-Benedict, Katch-McArdle.',
    color: 'bg-sunshine-100 text-sunshine-600',
    iconBg: 'bg-sunshine-200',
  },
  {
    icon: Target,
    title: 'Accurate Results',
    description: 'Precise BMR and TDEE calculations.',
    color: 'bg-lime-100 text-lime-600',
    iconBg: 'bg-lime-200',
  },
  {
    icon: Clock,
    title: 'Zigzag Cycling',
    description: 'Alternate calorie days for better adherence.',
    color: 'bg-lavender-100 text-lavender-600',
    iconBg: 'bg-lavender-200',
  },
  {
    icon: ShieldCheck,
    title: '100% Free',
    description: 'No sign-up or hidden fees.',
    color: 'bg-coral-100 text-coral-600',
    iconBg: 'bg-coral-200',
  },
]

export function FeaturesSection() {
  return (
    <section className="section bg-white">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-charcoal-900 mb-3">
            Why Use Our Calculator?
          </h2>
          <p className="text-charcoal-600">
            Built specifically for UK users with NHS guidelines in mind.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div key={index} className={`p-6 rounded-3xl ${feature.color} hover:scale-[1.02] transition-transform duration-300`}>
                <div className={`w-12 h-12 rounded-2xl ${feature.iconBg} flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-charcoal-900 mb-2 text-lg">{feature.title}</h3>
                <p className="text-sm text-charcoal-600">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
