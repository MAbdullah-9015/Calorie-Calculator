import { Scale, Heart, Calculator } from 'lucide-react'

const trustPoints = [
  {
    icon: Scale,
    text: 'UK-Friendly Units',
    subtext: 'Stones, pounds, kg, cm',
  },
  {
    icon: Heart,
    text: 'NHS-Aligned Guidance',
    subtext: 'Practical healthy advice',
  },
  {
    icon: Calculator,
    text: 'BMR + TDEE Results',
    subtext: 'Maintenance & goals',
  },
]

export function TrustStrip() {
  return (
    <section className="py-6 bg-cursor-surface-card border-y border-cursor-hairline">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {trustPoints.map((point, index) => {
            const Icon = point.icon
            return (
              <div key={index} className="flex items-center gap-3 justify-center md:justify-start">
                <div className="w-10 h-10 rounded-lg bg-cursor-surface-strong flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-cursor-ink" />
                </div>
                <div>
                  <p className="text-sm font-medium text-cursor-ink">{point.text}</p>
                  <p className="text-xs text-cursor-muted">{point.subtext}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
