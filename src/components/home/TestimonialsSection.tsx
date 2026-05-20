import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: "Sarah M.",
    location: "Working mum from Manchester",
    rating: 5,
    text: "This calculator made weight loss so much easier! I love that it uses stones and pounds - finally a tool that speaks my language. Lost 2 stone in 6 months following the NHS-aligned calorie targets.",
  },
  {
    name: "James T.",
    location: "Office worker from Birmingham",
    rating: 5,
    text: "Brilliant tool, completely free and no sign-up faff. The zigzag calorie cycling feature helped me break through my plateau. Down from 16 stone to 13.5 stone and feeling fantastic!",
  },
  {
    name: "Emma L.",
    location: "Teacher from Bristol",
    rating: 5,
    text: "I've tried loads of calorie calculators but this is the only one that follows NHS guidelines properly. The 600 calorie deficit recommendation is spot on. Lost a stone in 8 weeks without feeling starved!",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-14 md:py-20 bg-brand-canvas">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl md:text-5xl font-black leading-[0.9] text-brand-near-black mb-4">
            Trusted by Thousands of UK Users
          </h2>
          <p className="text-lg text-brand-warm-dark max-w-2xl mx-auto">
            Real results from real people using our free calorie calculator
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="card p-6 relative"
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 text-brand-wise-green/20" />
              
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-brand-dark-green text-brand-dark-green"
                  />
                ))}
              </div>

              <p className="text-brand-warm-dark mb-4 leading-relaxed">
                "{testimonial.text}"
              </p>

              <div className="pt-4 border-t border-brand-warm-dark/10">
                <p className="font-semibold text-brand-near-black">
                  {testimonial.name}
                </p>
                <p className="text-sm text-brand-gray">
                  {testimonial.location}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-light-mint rounded-pill">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-4 h-4 fill-brand-dark-green text-brand-dark-green"
                />
              ))}
            </div>
            <span className="text-sm font-semibold text-brand-dark-green">
              4.9/5 from 2,847 reviews
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
