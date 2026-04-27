export function HowItWorksSection() {
  const steps = [
    { num: '1', title: 'Enter Your Details', desc: 'Age, gender, height, and weight' },
    { num: '2', title: 'Select Activity Level', desc: 'From sedentary to very active' },
    { num: '3', title: 'Get Your Results', desc: 'BMR, TDEE, and calorie targets' },
  ]

  return (
    <section className="section bg-brand-light-surface">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display text-4xl md:text-5xl font-black leading-[0.9] text-brand-near-black mb-3">How It Works</h2>
          <p className="text-brand-warm-dark">Three simple steps to your personalized calorie plan.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="card p-6 text-center">
              <div className="w-12 h-12 rounded-pill bg-brand-wise-green text-brand-dark-green font-bold text-lg flex items-center justify-center mx-auto mb-4">
                {step.num}
              </div>
              <h3 className="font-semibold text-brand-near-black mb-2">{step.title}</h3>
              <p className="text-sm text-brand-warm-dark">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
