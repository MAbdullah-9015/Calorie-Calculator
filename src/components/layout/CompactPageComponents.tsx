import { LucideIcon } from 'lucide-react'

interface CompactPageHeroProps {
  icon: LucideIcon
  title: string
  description: string
  badges?: string[]
}

export function CompactPageHero({ icon: Icon, title, description, badges }: CompactPageHeroProps) {
  return (
    <section className="py-8 md:py-10 bg-cursor-canvas border-b border-cursor-hairline">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-cursor-surface-strong rounded-lg mb-4">
            <Icon className="w-6 h-6 text-cursor-ink" />
          </div>
          <h1 className="text-3xl md:text-4xl font-normal text-cursor-ink mb-3 tracking-display-lg">
            {title}
          </h1>
          <p className="text-sm md:text-base text-cursor-body mb-4">
            {description}
          </p>
          {badges && badges.length > 0 && (
            <div className="flex flex-wrap justify-center gap-2">
              {badges.map((badge, index) => (
                <span
                  key={index}
                  className="badge-primary"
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
    <section className="py-8 bg-cursor-canvas-soft">
      <div className="container-custom">
        <div className="max-w-2xl mx-auto text-center card p-6">
          <h2 className="text-xl font-normal text-cursor-ink mb-2 tracking-display-md">
            {title}
          </h2>
          <p className="text-sm text-cursor-body mb-4">
            {description}
          </p>
          <a
            href={buttonLink}
            className="btn-primary inline-flex"
          >
            {buttonText}
          </a>
        </div>
      </div>
    </section>
  )
}
