const trustPoints = [
  {
    text: 'UK-Friendly Units',
    subtext: 'Stones, pounds, kg, cm',
  },
  {
    text: 'NHS-Aligned Guidance',
    subtext: 'Practical healthy advice',
  },
  {
    text: 'BMR + TDEE Results',
    subtext: 'Maintenance & goals',
  },
]

export function TrustStrip() {
  return (
    <section className="py-8 bg-cursor-surface-card border-y border-cursor-hairline">
      <div className="container-custom">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
          {trustPoints.map((point) => (
            <div key={point.text} className="sm:text-center">
              <p className="font-display text-base font-medium text-cursor-ink">{point.text}</p>
              <p className="text-sm text-cursor-muted mt-0.5">{point.subtext}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
