import { LucideIcon } from 'lucide-react'

interface CompactPageHeroProps {
  icon: LucideIcon
  title: string
  description: string
  badges?: string[]
}

export function CompactPageHero({ icon: Icon, title, description, badges }: CompactPageHeroProps) {
  return (
    <section className="py-8 md:py-10 bg-brand-canvas border-b border-brand-warm-light">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-brand-wise-green rounded-full mb-4">
            <Icon className="w-6 h-6 text-brand-dark-green" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-brand-near-black mb-3">
            {title}
          </h1>
          <p className="text-sm md:text-base text-brand-warm-dark mb-4">
            {description}
          </p>
          {badges && badges.length > 0 && (
            <div className="flex flex-wrap justify-center gap-2">
              {badges.map((badge, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-brand-light-mint text-brand-dark-green rounded-pill text-xs font-medium"
                >
                  {badge}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

interface CompactCTASectionProps {
  title?: string
  description?: string
  buttonText?: string
  buttonLink?: string
}

export function CompactCTASection({
  title = "Calculate your daily calories",
  description = "Use our free UK calorie calculator to estimate your maintenance, weight loss, or muscle gain calories.",
  buttonText = "Open calorie calculator",
  buttonLink = "/#calculator"
}: CompactCTASectionProps) {
  return (
    <section className="py-8 bg-brand-light-surface">
      <div className="container-custom">
        <div className="max-w-2xl mx-auto text-center card p-6 bg-brand-light-mint border-brand-wise-green">
          <h2 className="text-xl font-bold text-brand-near-black mb-2">
            {title}
          </h2>
          <p className="text-sm text-brand-warm-dark mb-4">
            {description}
          </p>
          <a
            href={buttonLink}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-brand-wise-green text-brand-dark-green text-sm font-semibold rounded-pill hover:scale-105 active:scale-95 transition-all shadow-md shadow-brand-wise-green/20"
          >
            {buttonText}
          </a>
        </div>
      </div>
    </section>
  )
}
