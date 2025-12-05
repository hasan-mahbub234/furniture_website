"use client"

const testimonials = [
  {
    id: 1,
    quote: "LUXE has completely transformed my living space. Every piece is not just furniture—it's art.",
    author: "Sarah Mitchell",
    role: "Interior Designer",
  },
  {
    id: 2,
    quote: "The quality is exceptional. After six months, my sofa still looks brand new. Highly recommended.",
    author: "James Chen",
    role: "Architect",
  },
  {
    id: 3,
    quote: "I appreciate the attention to detail and sustainability practices. True luxury with a conscience.",
    author: "Emma Rodriguez",
    role: "Design Enthusiast",
  },
  {
    id: 4,
    quote: "Investing in LUXE furniture was the best decision for my home. Timeless and elegant.",
    author: "Michael Thompson",
    role: "Entrepreneur",
  },
]

export default function Testimonials() {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-5xl md:text-6xl font-bold tracking-tighter mb-6">What Our Clients Say</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Real experiences from those who have transformed their spaces with LUXE.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="p-8 border border-gray-200 rounded-lg hover:shadow-lg transition-shadow"
            >
              <p className="text-xl font-serif text-gray-800 mb-6 leading-relaxed">"{testimonial.quote}"</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-black">{testimonial.author}</p>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-500">
                      ★
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
