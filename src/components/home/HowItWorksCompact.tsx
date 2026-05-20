export function HowItWorksCompact() {
  const steps = [
    { num: '1', title: 'Enter your details', desc: 'Age, gender, height, weight' },
    { num: '2', title: 'Choose your goal', desc: 'Weight loss, maintenance, or gain' },
    { num: '3', title: 'Get your calorie target', desc: 'BMR, TDEE, and daily goals' },
  ]

  return (
    <section className="py-8 md:py-10 bg-brand-canvas">
      <div className="container-custom">
        <h2 className="text-2xl md:text-3xl font-bold text-brand-near-black mb-6 text-center">
          How It Works
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="flex items-start gap-3 p-4 rounded-lg bg-brand-light-surface">
              <div className="w-8 h-8 rounded-full bg-brand-wise-green text-brand-dark-green font-bold text-sm flex items-center justify-center flex-shrink-0">
                {step.num}
              </div>
              <div>
                <h3 className="text-sm font-semibold text-brand-near-black mb-1">{step.title}</h3>
                <p className="text-xs text-brand-warm-dark">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
