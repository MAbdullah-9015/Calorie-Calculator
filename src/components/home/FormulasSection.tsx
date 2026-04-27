export function FormulasSection() {
  return (
    <section className="section bg-brand-canvas">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-4xl md:text-5xl font-black leading-[0.9] text-brand-near-black mb-6 text-center">BMR Formulas Explained</h2>
          
          <div className="space-y-6">
            <div className="card p-6">
              <h3 className="font-semibold text-brand-near-black mb-2">Mifflin-St Jeor (Recommended)</h3>
              <p className="text-sm text-brand-warm-dark mb-3">Most accurate for modern populations.</p>
              <code className="text-sm bg-brand-light-mint text-brand-dark-green px-3 py-1 rounded-pill">
                Men: (10 × weight) + (6.25 × height) - (5 × age) + 5
              </code>
            </div>
            
            <div className="card p-6">
              <h3 className="font-semibold text-brand-near-black mb-2">Harris-Benedict</h3>
              <p className="text-sm text-brand-warm-dark mb-3">Classic formula, revised in 1984.</p>
              <code className="text-sm bg-brand-light-mint text-brand-dark-green px-3 py-1 rounded-pill">
                Men: 88.362 + (13.397 × weight) + (4.799 × height) - (5.677 × age)
              </code>
            </div>
            
            <div className="card p-6">
              <h3 className="font-semibold text-brand-near-black mb-2">Katch-McArdle</h3>
              <p className="text-sm text-brand-warm-dark mb-3">Uses lean body mass, requires body fat %.</p>
              <code className="text-sm bg-brand-light-mint text-brand-dark-green px-3 py-1 rounded-pill">
                BMR = 370 + (21.6 × lean body mass in kg)
              </code>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
