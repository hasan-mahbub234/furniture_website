"use client"

import Image from "next/image"

const showroomImages = [
  {
    id: 1,
    src: "/luxury-living-room-modern-interior.jpg",
    alt: "Living Room Showcase",
  },
  {
    id: 2,
    src: "/modern-bedroom-minimalist-design.jpg",
    alt: "Bedroom Showcase",
  },
  {
    id: 3,
    src: "/contemporary-dining-room-elegant.jpg",
    alt: "Dining Room Showcase",
  },
  {
    id: 4,
    src: "/luxury-home-office-modern.jpg",
    alt: "Home Office Showcase",
  },
]

export default function ShowroomGallery() {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-5xl md:text-6xl font-bold tracking-tighter mb-6">Showroom Gallery</h2>
          <p className="text-xl text-gray-600 max-w-2xl">
            Explore our curated showroom spaces showcasing furniture in luxury home environments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {showroomImages.map((image) => (
            <div
              key={image.id}
              className="group relative h-64 overflow-hidden rounded-lg backdrop-blur-sm hover:shadow-xl transition-all duration-300"
            >
              <Image
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
