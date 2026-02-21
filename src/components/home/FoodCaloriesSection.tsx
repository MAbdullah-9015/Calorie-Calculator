const foods = [
  { name: 'Apple', calories: 52, unit: '100g', emoji: '🍎' },
  { name: 'Banana', calories: 89, unit: '100g', emoji: '🍌' },
  { name: 'Chicken Breast', calories: 165, unit: '100g', emoji: '🍗' },
  { name: 'White Rice', calories: 130, unit: '100g', emoji: '🍚' },
  { name: 'Egg (large)', calories: 78, unit: '1 egg', emoji: '🥚' },
  { name: 'Salmon', calories: 208, unit: '100g', emoji: '🐟' },
  { name: 'Broccoli', calories: 34, unit: '100g', emoji: '🥦' },
  { name: 'Whole Milk', calories: 61, unit: '100ml', emoji: '🥛' },
]

export function FoodCaloriesSection() {
  return (
    <section className="section bg-white">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-charcoal-900 mb-3">Common Food Calories</h2>
          <p className="text-charcoal-600">Quick reference for everyday foods.</p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {foods.map((food, index) => (
              <div key={index} className="p-4 bg-lime-50 border border-lime-200 rounded-2xl text-center hover:bg-lime-100 transition-colors">
                <div className="text-2xl mb-2">{food.emoji}</div>
                <p className="font-semibold text-charcoal-900 text-sm">{food.name}</p>
                <p className="text-xl font-bold text-coral-500">{food.calories}</p>
                <p className="text-xs text-charcoal-500">kcal / {food.unit}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
