const exercises = [
  { name: 'Walking (3 mph)', calories: 280 },
  { name: 'Running (6 mph)', calories: 590 },
  { name: 'Cycling (moderate)', calories: 480 },
  { name: 'Swimming', calories: 420 },
  { name: 'Yoga', calories: 180 },
  { name: 'Weight Training', calories: 220 },
  { name: 'Dancing', calories: 330 },
  { name: 'Football', calories: 520 },
]

export function ExerciseCaloriesCompact() {
  return (
    <section className="py-8 md:py-10 bg-brand-light-surface">
      <div className="container-custom">
        <h2 className="text-2xl md:text-3xl font-bold text-brand-near-black mb-2 text-center">
          Calories Burned by Exercise
        </h2>
        <p className="text-sm text-brand-warm-dark mb-6 text-center">Estimated per hour for a 70kg person</p>

        <div className="max-w-2xl mx-auto">
          <div className="bg-brand-canvas rounded-lg overflow-hidden border border-brand-warm-light">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-brand-light-surface">
                  <th className="text-left py-3 px-4 font-semibold text-brand-near-black">Exercise</th>
                  <th className="text-right py-3 px-4 font-semibold text-brand-near-black">Calories/Hour</th>
                </tr>
              </thead>
              <tbody>
                {exercises.map((exercise, index) => (
                  <tr key={index} className="border-t border-brand-warm-light hover:bg-brand-light-surface/50 transition-colors">
                    <td className="py-2.5 px-4 text-brand-near-black">{exercise.name}</td>
                    <td className="py-2.5 px-4 text-right font-semibold text-brand-dark-green">{exercise.calories} kcal</td>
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
