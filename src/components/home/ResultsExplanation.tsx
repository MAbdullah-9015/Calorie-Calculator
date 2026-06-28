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
    <section className="py-8 md:py-10 bg-cursor-canvas-soft">
      <div className="container-custom">
        <h2 className="text-2xl md:text-3xl font-normal text-cursor-ink mb-6 text-center tracking-display-lg">
          Understanding Your Results
        </h2>

        <div className="max-w-3xl mx-auto">
          <div className="bg-cursor-surface-card rounded-lg overflow-hidden border border-cursor-hairline">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-cursor-surface-strong">
                  <th className="text-left py-3 px-4 font-semibold text-cursor-ink">Term</th>
                  <th className="text-left py-3 px-4 font-semibold text-cursor-ink hidden md:table-cell">Full Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-cursor-ink">What It Means</th>
                </tr>
              </thead>
              <tbody>
                {terms.map((item, index) => (
                  <tr key={index} className="border-t border-cursor-hairline">
                    <td className="py-3 px-4 font-medium text-cursor-primary">{item.term}</td>
                    <td className="py-3 px-4 text-cursor-body hidden md:table-cell">{item.full}</td>
                    <td className="py-3 px-4 text-cursor-body">{item.desc}</td>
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
