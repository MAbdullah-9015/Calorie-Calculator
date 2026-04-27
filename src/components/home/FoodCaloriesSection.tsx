const foods = [
  { name: 'Apple', calories: 52, unit: '100g' },
  { name: 'Banana', calories: 89, unit: '100g' },
  { name: 'Chicken Breast', calories: 165, unit: '100g' },
  { name: 'White Rice', calories: 130, unit: '100g' },
  { name: 'Egg (large)', calories: 78, unit: '1 egg' },
  { name: 'Salmon', calories: 208, unit: '100g' },
  { name: 'Broccoli', calories: 34, unit: '100g' },
  { name: 'Whole Milk', calories: 61, unit: '100ml' },
]

export function FoodCaloriesSection() {
  return (
    <section className="section bg-brand-canvas">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display text-4xl md:text-5xl font-black leading-[0.9] text-brand-near-black mb-3">Common Food Calories</h2>
          <p className="text-brand-warm-dark">Quick reference for everyday foods.</p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {foods.map((food, index) => (
              <div key={index} className="card p-4 text-center">
                <p className="font-medium text-brand-near-black">{food.name}</p>
                <p className="text-lg font-bold text-brand-near-black">{food.calories}</p>
                <p className="text-xs text-brand-gray">kcal / {food.unit}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
