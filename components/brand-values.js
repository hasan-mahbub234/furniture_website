"use client"

const values = [
  {
    id: 1,
    icon: "◈",
    title: "Sustainability",
    description: "Environmentally conscious production using renewable materials and ethical practices.",
  },
  {
    id: 2,
    icon: "★",
    title: "Craftsmanship",
    description: "Master artisans dedicated to creating pieces that stand the test of time.",
  },
  {
    id: 3,
    icon: "◆",
    title: "Innovation",
    description: "Blending traditional techniques with modern design for contemporary luxury.",
  },
  {
    id: 4,
    icon: "◉",
    title: "Customer Focus",
    description: "Dedicated support and warranty ensuring your complete satisfaction.",
  },
]

export default function BrandValues() {
  return (
    <section className="py-24 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-5xl md:text-6xl font-bold tracking-tighter mb-6">Our Values</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Built on principles that define everything we create and how we operate.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value) => (
            <div
              key={value.id}
              className="p-8 bg-white rounded-lg border border-gray-200 hover:border-black transition-colors text-center"
            >
              <div className="text-5xl mb-4 text-black">{value.icon}</div>
              <h3 className="text-xl font-bold mb-3 text-black">{value.title}</h3>
              <p className="text-gray-600 leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
