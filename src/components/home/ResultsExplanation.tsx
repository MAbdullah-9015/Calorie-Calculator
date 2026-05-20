export function ResultsExplanation() {
  const terms = [
    {
      term: 'BMR',
      full: 'Basal Metabolic Rate',
      desc: 'Calories your body burns at rest',
    },
    {
      term: 'TDEE',
      full: 'Total Daily Energy Expenditure',
      desc: 'BMR plus activity calories',
    },
    {
      term: 'Calorie Deficit',
      full: 'Weight Loss',
      desc: 'Eat less than TDEE (NHS: -600 kcal/day)',
    },
    {
      term: 'Maintenance',
      full: 'Maintain Weight',
      desc: 'Eat at your TDEE level',
    },
    {
      term: 'Calorie Surplus',
      full: 'Muscle Gain',
      desc: 'Eat more than TDEE (+250-500 kcal/day)',
    },
  ]

  return (
    <section className="py-8 md:py-10 bg-brand-light-surface">
      <div className="container-custom">
        <h2 className="text-2xl md:text-3xl font-bold text-brand-near-black mb-6 text-center">
          Understanding Your Results
        </h2>

        <div className="max-w-3xl mx-auto">
          <div className="bg-brand-canvas rounded-lg overflow-hidden border border-brand-warm-light">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-brand-light-surface">
                  <th className="text-left py-3 px-4 font-semibold text-brand-near-black">Term</th>
                  <th className="text-left py-3 px-4 font-semibold text-brand-near-black hidden md:table-cell">Full Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-brand-near-black">What It Means</th>
                </tr>
              </thead>
              <tbody>
                {terms.map((item, index) => (
                  <tr key={index} className="border-t border-brand-warm-light">
                    <td className="py-3 px-4 font-semibold text-brand-dark-green">{item.term}</td>
                    <td className="py-3 px-4 text-brand-warm-dark hidden md:table-cell">{item.full}</td>
                    <td className="py-3 px-4 text-brand-warm-dark">{item.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}
