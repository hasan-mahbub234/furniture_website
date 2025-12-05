"use client"

import Image from "next/image"

export default function CollectionHighlight() {
  return (
    <section className="relative py-20 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-primary/5 backdrop-blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div>
              <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-2">New Arrivals</p>
              <h2 className="text-5xl md:text-6xl font-bold tracking-tighter">Curated For You</h2>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Discover our latest collection of minimalist furniture pieces designed for the modern home. Each item is
              carefully selected for its exceptional quality and aesthetic appeal.
            </p>

            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold text-xl mt-1">•</span>
                <span className="text-foreground">Premium materials sourced globally</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold text-xl mt-1">•</span>
                <span className="text-foreground">Sustainable and eco-friendly production</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold text-xl mt-1">•</span>
                <span className="text-foreground">Limited edition pieces available</span>
              </li>
            </ul>

            <button className="px-8 py-3 bg-primary text-primary-foreground font-semibold hover:opacity-90 transition">
              Shop New Collection
            </button>
          </div>

          {/* Right Image */}
          <div className="relative h-96 md:h-full rounded-lg overflow-hidden">
            <Image src="/modern-minimalist-furniture-showroom-interior-desi.jpg" alt="Collection Highlight" fill className="object-cover" />
            <div className="absolute inset-0 bg-black/10" />
          </div>
        </div>
      </div>
    </section>
  )
}
