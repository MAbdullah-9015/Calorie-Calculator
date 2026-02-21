const exercises = [
  { name: 'Walking (3 mph)', calories: 280, emoji: '🚶' },
  { name: 'Running (6 mph)', calories: 590, emoji: '🏃' },
  { name: 'Cycling (moderate)', calories: 480, emoji: '🚴' },
  { name: 'Swimming', calories: 420, emoji: '🏊' },
  { name: 'Yoga', calories: 180, emoji: '🧘' },
  { name: 'Weight Training', calories: 220, emoji: '🏋️' },
]

export function ExerciseCaloriesSection() {
  return (
    <section className="section bg-lime-100/50">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-charcoal-900 mb-3">Calories Burned by Exercise</h2>
          <p className="text-charcoal-600">Estimated calories burned per hour (70kg person).</p>
        </div>

        <div className="max-w-xl mx-auto">
          <div className="space-y-3">
            {exercises.map((exercise, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-white rounded-2xl border border-lime-200 hover:border-coral-300 transition-colors">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{exercise.emoji}</span>
                  <span className="text-charcoal-900 font-medium">{exercise.name}</span>
                </div>
                <span className="font-bold text-coral-500 text-lg">{exercise.calories} <span className="text-sm font-normal text-charcoal-500">kcal</span></span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
