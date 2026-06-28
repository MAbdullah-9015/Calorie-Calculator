const foods = [
  { name: 'Apple', calories: 52, unit: '100g' },
  { name: 'Banana', calories: 89, unit: '100g' },
  { name: 'Chicken Breast', calories: 165, unit: '100g' },
  { name: 'White Rice', calories: 130, unit: '100g' },
  { name: 'Egg (large)', calories: 78, unit: '1 egg' },
  { name: 'Salmon', calories: 208, unit: '100g' },
  { name: 'Broccoli', calories: 34, unit: '100g' },
  { name: 'Whole Milk', calories: 61, unit: '100ml' },
  { name: 'Brown Bread', calories: 247, unit: '100g' },
  { name: 'Cheddar Cheese', calories: 402, unit: '100g' },
]

export function FoodCaloriesCompact() {
  return (
    <section className="py-8 md:py-10 bg-cursor-canvas">
      <div className="container-custom">
        <h2 className="text-2xl md:text-3xl font-normal text-cursor-ink mb-2 text-center tracking-display-lg">
          Common Food Calories
        </h2>
        <p className="text-sm text-cursor-body mb-6 text-center">Quick reference for everyday UK foods</p>

        <div className="max-w-3xl mx-auto">
          <div className="bg-cursor-surface-card rounded-lg overflow-hidden border border-cursor-hairline">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-cursor-surface-strong">
                  <th className="text-left py-3 px-4 font-semibold text-cursor-ink">Food</th>
                  <th className="text-right py-3 px-4 font-semibold text-cursor-ink">Calories</th>
                  <th className="text-right py-3 px-4 font-semibold text-cursor-ink">Per</th>
                </tr>
              </thead>
              <tbody>
                {foods.map((food, index) => (
                  <tr key={index} className="border-t border-cursor-hairline hover:bg-cursor-canvas-soft transition-colors">
                    <td className="py-2.5 px-4 text-cursor-ink">{food.name}</td>
                    <td className="py-2.5 px-4 text-right font-medium text-cursor-primary">{food.calories} kcal</td>
                    <td className="py-2.5 px-4 text-right text-cursor-muted text-xs">{food.unit}</td>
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
