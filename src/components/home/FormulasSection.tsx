export function FormulasSection() {
  return (
    <section className="section bg-white">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-charcoal-900 mb-6 text-center">BMR Formulas Explained</h2>
          
          <div className="space-y-4">
            <div className="p-6 bg-lavender-50 border border-lavender-200 rounded-2xl">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-1 bg-lavender-200 text-lavender-700 text-xs font-semibold rounded-full">Recommended</span>
              </div>
              <h3 className="font-bold text-charcoal-900 mb-2">Mifflin-St Jeor</h3>
              <p className="text-sm text-charcoal-600 mb-3">Most accurate for modern populations.</p>
              <code className="text-sm bg-white px-3 py-2 rounded-xl block text-charcoal-700">
                Men: (10 × weight) + (6.25 × height) - (5 × age) + 5
              </code>
            </div>
            
            <div className="p-6 bg-sunshine-50 border border-sunshine-200 rounded-2xl">
              <h3 className="font-bold text-charcoal-900 mb-2">Harris-Benedict</h3>
              <p className="text-sm text-charcoal-600 mb-3">Classic formula, revised in 1984.</p>
              <code className="text-sm bg-white px-3 py-2 rounded-xl block text-charcoal-700">
                Men: 88.362 + (13.397 × weight) + (4.799 × height) - (5.677 × age)
              </code>
            </div>
            
            <div className="p-6 bg-coral-50 border border-coral-200 rounded-2xl">
              <h3 className="font-bold text-charcoal-900 mb-2">Katch-McArdle</h3>
              <p className="text-sm text-charcoal-600 mb-3">Uses lean body mass, requires body fat %.</p>
              <code className="text-sm bg-white px-3 py-2 rounded-xl block text-charcoal-700">
                BMR = 370 + (21.6 × lean body mass in kg)
              </code>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
