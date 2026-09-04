export function HowItWorksCompact() {
  const steps = [
    { num: '1', title: 'Enter your details', desc: 'Age, gender, height, weight' },
    { num: '2', title: 'Choose your goal', desc: 'Weight loss, maintenance, or gain' },
    { num: '3', title: 'Get your calorie target', desc: 'BMR, TDEE, and daily goals' },
  ]

  return (
    <section className="py-10 md:py-14 bg-cursor-canvas">
      <div className="container-custom">
        <h2 className="font-display text-2xl md:text-3xl font-medium text-cursor-ink mb-2 text-center tracking-display-lg">
          How it works
        </h2>
        <p className="text-sm text-cursor-body mb-8 text-center">Three simple steps to your daily calorie target</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="relative p-5 rounded-lg bg-cursor-surface-card border border-cursor-hairline">
              <span className="font-display text-5xl font-semibold text-cursor-primary/25 leading-none select-none">
                {step.num}
              </span>
              <h3 className="font-display text-base font-medium text-cursor-ink mt-3 mb-1">{step.title}</h3>
              <p className="text-sm text-cursor-muted">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
