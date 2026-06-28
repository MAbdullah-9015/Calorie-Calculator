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
    <section className="py-8 md:py-10 bg-cursor-canvas">
      <div className="container-custom">
        <div className="text-center mb-6">
          <h2 className="text-2xl md:text-3xl font-normal text-cursor-ink mb-2 tracking-display-lg">
            Trusted by Thousands of UK Users
          </h2>
          <p className="text-sm text-cursor-body">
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
                className="w-8 h-8 rounded-md bg-cursor-surface-card border border-cursor-hairline flex items-center justify-center hover:border-cursor-hairline-strong transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-4 h-4 text-cursor-ink" />
              </button>

              {/* Dots */}
              <div className="flex gap-1.5">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentIndex
                        ? 'bg-cursor-primary w-6'
                        : 'bg-cursor-hairline'
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={nextTestimonial}
                className="w-8 h-8 rounded-md bg-cursor-surface-card border border-cursor-hairline flex items-center justify-center hover:border-cursor-hairline-strong transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-4 h-4 text-cursor-ink" />
              </button>
            </div>
          </div>
        </div>

        {/* Attribution */}
        <div className="text-center">
          <p className="text-xs text-cursor-muted">
            User feedback shared with permission. Results vary by individual.
          </p>
        </div>
      </div>
    </section>
  )
}

function TestimonialCard({ testimonial }: { testimonial: typeof testimonials[0] }) {
  return (
    <div className="card p-4 relative">
      <Quote className="absolute top-3 right-3 w-6 h-6 text-cursor-hairline" />

      <div className="flex gap-0.5 mb-2.5">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star
            key={i}
            className="w-4 h-4 fill-cursor-primary text-cursor-primary"
          />
        ))}
      </div>

      <p className="text-sm text-cursor-body mb-3 leading-relaxed">
        &ldquo;{testimonial.text}&rdquo;
      </p>

      <div className="pt-3 border-t border-cursor-hairline">
        <p className="text-sm font-medium text-cursor-ink">
          {testimonial.name}
        </p>
        <p className="text-xs text-cursor-muted">
          {testimonial.location}
        </p>
      </div>
    </div>
  )
}
