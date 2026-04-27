const exercises = [
  { name: 'Walking (3 mph)', calories: 280 },
  { name: 'Running (6 mph)', calories: 590 },
  { name: 'Cycling (moderate)', calories: 480 },
  { name: 'Swimming', calories: 420 },
  { name: 'Yoga', calories: 180 },
  { name: 'Weight Training', calories: 220 },
]

export function ExerciseCaloriesSection() {
  return (
    <section className="section bg-brand-light-surface">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display text-4xl md:text-5xl font-black leading-[0.9] text-brand-near-black mb-3">Calories Burned by Exercise</h2>
          <p className="text-brand-warm-dark">Estimated calories burned per hour (70kg person).</p>
        </div>

        <div className="max-w-xl mx-auto">
          <div className="space-y-3">
            {exercises.map((exercise, index) => (
              <div key={index} className="card flex items-center justify-between p-4">
                <span className="text-brand-near-black">{exercise.name}</span>
                <span className="font-semibold text-brand-near-black">{exercise.calories} kcal</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
