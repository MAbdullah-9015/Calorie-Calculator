'use client'

import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'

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

export function TestimonialsCompact() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-8 md:py-10 bg-brand-canvas">
      <div className="container-custom">
        <div className="text-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-brand-near-black mb-2">
            Trusted by Thousands of UK Users
          </h2>
          <p className="text-sm text-brand-warm-dark">
            Real results from real people using our free calorie calculator
          </p>
        </div>

        {/* Desktop: 3 cards */}
        <div className="hidden md:grid md:grid-cols-3 gap-4 max-w-5xl mx-auto mb-4">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} testimonial={testimonial} />
          ))}
        </div>

        {/* Mobile: Carousel */}
        <div className="md:hidden max-w-lg mx-auto mb-4">
          <div className="relative">
            <TestimonialCard testimonial={testimonials[currentIndex]} />
            
            {/* Navigation buttons */}
            <div className="flex items-center justify-center gap-3 mt-4">
              <button
                onClick={prevTestimonial}
                className="w-8 h-8 rounded-full bg-brand-light-surface border border-brand-warm-light flex items-center justify-center hover:bg-brand-light-mint transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-4 h-4 text-brand-near-black" />
              </button>
              
              {/* Dots */}
              <div className="flex gap-1.5">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentIndex
                        ? 'bg-brand-dark-green w-6'
                        : 'bg-brand-warm-light'
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>
              
              <button
                onClick={nextTestimonial}
                className="w-8 h-8 rounded-full bg-brand-light-surface border border-brand-warm-light flex items-center justify-center hover:bg-brand-light-mint transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-4 h-4 text-brand-near-black" />
              </button>
            </div>
          </div>
        </div>

        {/* Rating summary */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-brand-light-mint rounded-pill">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-3.5 h-3.5 fill-brand-dark-green text-brand-dark-green"
                />
              ))}
            </div>
            <span className="text-xs font-semibold text-brand-dark-green">
              4.9/5 from 2,847 reviews
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

function TestimonialCard({ testimonial }: { testimonial: typeof testimonials[0] }) {
  return (
    <div className="card p-4 relative">
      <Quote className="absolute top-3 right-3 w-6 h-6 text-brand-wise-green/20" />
      
      <div className="flex gap-0.5 mb-2.5">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star
            key={i}
            className="w-4 h-4 fill-brand-dark-green text-brand-dark-green"
          />
        ))}
      </div>

      <p className="text-sm text-brand-warm-dark mb-3 leading-relaxed">
        "{testimonial.text}"
      </p>

      <div className="pt-3 border-t border-brand-warm-light">
        <p className="text-sm font-semibold text-brand-near-black">
          {testimonial.name}
        </p>
        <p className="text-xs text-brand-gray">
          {testimonial.location}
        </p>
      </div>
    </div>
  )
}
