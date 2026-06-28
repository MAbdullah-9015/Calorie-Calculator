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
    <section className="py-8 md:py-10 bg-cursor-canvas-soft">
      <div className="container-custom">
        <h2 className="text-2xl md:text-3xl font-normal text-cursor-ink mb-2 text-center tracking-display-lg">
          Calories Burned by Exercise
        </h2>
        <p className="text-sm text-cursor-body mb-6 text-center">Estimated per hour for a 70kg person</p>

        <div className="max-w-2xl mx-auto">
          <div className="bg-cursor-surface-card rounded-lg overflow-hidden border border-cursor-hairline">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-cursor-surface-strong">
                  <th className="text-left py-3 px-4 font-semibold text-cursor-ink">Exercise</th>
                  <th className="text-right py-3 px-4 font-semibold text-cursor-ink">Calories/Hour</th>
                </tr>
              </thead>
              <tbody>
                {exercises.map((exercise, index) => (
                  <tr key={index} className="border-t border-cursor-hairline hover:bg-cursor-canvas-soft transition-colors">
                    <td className="py-2.5 px-4 text-cursor-ink">{exercise.name}</td>
                    <td className="py-2.5 px-4 text-right font-medium text-cursor-primary">{exercise.calories} kcal</td>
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
