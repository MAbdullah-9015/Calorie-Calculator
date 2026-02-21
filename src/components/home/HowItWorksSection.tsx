export function HowItWorksSection() {
  const steps = [
    { num: '1', title: 'Enter Your Details', desc: 'Age, gender, height, and weight', color: 'bg-lavender-400' },
    { num: '2', title: 'Select Activity Level', desc: 'From sedentary to very active', color: 'bg-sunshine-400' },
    { num: '3', title: 'Get Your Results', desc: 'BMR, TDEE, and calorie targets', color: 'bg-coral-400' },
  ]

  return (
    <section className="section bg-lime-100/50">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-charcoal-900 mb-3">How It Works</h2>
          <p className="text-charcoal-600">Three simple steps to your personalized calorie plan.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              <div className={`w-14 h-14 rounded-full ${step.color} text-white font-bold text-xl flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                {step.num}
              </div>
              <h3 className="font-bold text-charcoal-900 mb-2 text-lg">{step.title}</h3>
              <p className="text-sm text-charcoal-600">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
