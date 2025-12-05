"use client"

import Image from "next/image"
import SnakeBorderCard from "./snake-border-card"

const designerPicks = [
  {
    id: 1,
    name: "Sculptural Lounge Chair",
    price: "$2,850",
    image: "/luxury-lounge-chair-modern.jpg",
  },
  {
    id: 2,
    name: "Marble Dining Table",
    price: "$4,200",
    image: "/luxury-marble-dining-table.jpg",
  },
  {
    id: 3,
    name: "Minimalist Bookshelf",
    price: "$1,950",
    image: "/luxury-minimalist-bookshelf.jpg",
  },
  {
    id: 4,
    name: "Designer Floor Lamp",
    price: "$1,450",
    image: "/luxury-designer-floor-lamp.jpg",
  },
  {
    id: 5,
    name: "Luxury Sectional Sofa",
    price: "$5,600",
    image: "/luxury-sectional-sofa-modern.jpg",
  },
  {
    id: 6,
    name: "Glass Coffee Table",
    price: "$1,200",
    image: "/luxury-glass-coffee-table.jpg",
  },
]

export default function DesignerPicks() {
  return (
    <section className="py-24 px-6 bg-black text-white">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-5xl md:text-6xl font-bold tracking-tighter mb-6">Designer Picks</h2>
          <p className="text-xl text-gray-400 max-w-2xl">
            Our curated selection of signature pieces that define luxury modern living.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {designerPicks.map((item) => (
            <SnakeBorderCard key={item.id}>
              <div className="overflow-hidden">
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 bg-black/50 backdrop-blur-sm">
                  <h3 className="text-xl font-bold mb-2">{item.name}</h3>
                  <p className="text-gray-300 font-semibold">{item.price}</p>
                </div>
              </div>
            </SnakeBorderCard>
          ))}
        </div>
      </div>
    </section>
  )
}
