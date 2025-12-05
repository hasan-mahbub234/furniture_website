"use client"

import { useState, useRef, useEffect } from "react"
import Image from "next/image"

export default function FurnitureCard({ product }) {
  const [borderPosition, setBorderPosition] = useState(0)
  const containerRef = useRef(null)
  const animationRef = useRef(null)

  useEffect(() => {
    const animate = () => {
      setBorderPosition((prev) => (prev + 2) % 300)
      animationRef.current = requestAnimationFrame(animate)
    }

    const container = containerRef.current
    if (container) {
      container.addEventListener("mouseenter", () => {
        animationRef.current = requestAnimationFrame(animate)
      })

      container.addEventListener("mouseleave", () => {
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current)
        }
        setBorderPosition(0)
      })
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="group relative overflow-hidden bg-background rounded-lg aspect-square"
      style={{
        "--border-position": `${borderPosition}px`,
      }}
    >
      <div
        className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `conic-gradient(from 0deg, transparent 0%, black 50%, transparent 100%)`,
          backgroundPosition: `${borderPosition}px 0`,
          backgroundSize: "30px 100%",
          padding: "2px",
        }}
      >
        <div className="absolute inset-[2px] bg-background rounded-[6px]" />
      </div>

      {/* Image Container */}
      <div className="relative w-full h-full overflow-hidden">
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-4 bg-gradient-to-t from-black/60 via-black/0 to-transparent">
        <h3 className="text-white font-semibold text-lg">{product.name}</h3>
        <p className="text-white/70 text-sm">{product.category}</p>
      </div>
    </div>
  )
}
