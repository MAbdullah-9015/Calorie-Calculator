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
    <section className="section bg-gray-50">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">Calories Burned by Exercise</h2>
          <p className="text-gray-600">Estimated calories burned per hour (70kg person).</p>
        </div>

        <div className="max-w-xl mx-auto">
          <div className="space-y-3">
            {exercises.map((exercise, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-white rounded-lg">
                <span className="text-gray-900">{exercise.name}</span>
                <span className="font-semibold text-gray-900">{exercise.calories} kcal</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
