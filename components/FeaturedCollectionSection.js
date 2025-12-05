"use client";

import Link from "next/link";
import { useRef, useState, useEffect } from "react";
import { motion, useAnimationFrame, useMotionValue } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const ITEM_WIDTH_MOBILE = 160;
const ITEM_WIDTH_DESKTOP = 240;

function FurnitureCard({ product }) {
  return (
    <div className="">
      <div className="w-full overflow-hidden border border-black/40 rounded-[6px] p-1 h-40 md:h-56">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full rounded-[6px] object-cover"
        />
      </div>

      <p className="text-[16px] md:text-[22px] font-mono text-center mt-1 md:text-base text-black">
        {product.category}
      </p>
    </div>
  );
}

export default function FeaturedCollectionSection() {
  const products = [
    {
      id: 1,
      name: "Marble Console",
      category: "Furniture",
      image: "/minimalist-marble-console-table-modern-design.jpg",
    },
    {
      id: 2,
      name: "Sculptural Chair",
      category: "Seating",
      image: "/modern-sculptural-armchair-geometric-design.jpg",
    },
    {
      id: 3,
      name: "Glass Shelving",
      category: "Storage",
      image: "/minimalist-glass-shelving-unit-modern.jpg",
    },
    {
      id: 4,
      name: "Pendant Lights",
      category: "Lighting",
      image: "/modern-pendant-lights-geometric-black-white.jpg",
    },
    { id: 5, name: "Woven Rug", category: "Textiles", image: "/Bedroom.jpg" },
    { id: 6, name: "Ceramic Vase", category: "Decor", image: "/Garden.jpg" },
    {
      id: 7,
      name: "Wood Coffee Table",
      category: "Furniture",
      image: "/Hallway.jpg",
    },
  ];

  const duplicatedItems = [...products, ...products, ...products];

  const x = useMotionValue(0);
  const containerRef = useRef(null);
  const [isInteracting, setIsInteracting] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [itemWidth, setItemWidth] = useState(ITEM_WIDTH_DESKTOP);

  const speed = 0.5;

  useEffect(() => {
    setIsMounted(true);
    const updateWidth = () => {
      if (window.innerWidth < 768) setItemWidth(ITEM_WIDTH_MOBILE);
      else setItemWidth(ITEM_WIDTH_DESKTOP);
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  useAnimationFrame(() => {
    if (
      !isInteracting &&
      isMounted &&
      containerRef.current &&
      products.length > 0
    ) {
      const totalWidth = itemWidth * products.length;
      let currentX = x.get();
      currentX -= speed;
      if (currentX <= -totalWidth) currentX += totalWidth;
      x.set(currentX);
    }
  });

  const handleScroll = (direction) => {
    if (!containerRef.current) return;
    setIsInteracting(true);

    const scrollAmount = itemWidth * 2;
    const totalWidth = itemWidth * products.length;

    let currentX = x.get();
    if (direction === "left") {
      currentX += scrollAmount;
      if (currentX > 0) currentX -= totalWidth;
    } else {
      currentX -= scrollAmount;
      if (currentX <= -totalWidth) currentX += totalWidth;
    }

    x.set(currentX);
    setTimeout(() => setIsInteracting(false), 1000);
  };

  return (
    <section className=" px-4 md:px-8 bg-secondary relative overflow-hidden">
      <div className="mx-auto">
        <div className=" mb-4 lg:mb-6 lg:text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter font-nunito ">
            Featured Collection
          </h2>
        </div>

        <div className="relative w-full h-[240px] md:h-[380px] overflow-hidden">
          <motion.div
            className="flex absolute left-0"
            ref={containerRef}
            style={{ x }}
          >
            {duplicatedItems.map((item, index) => (
              <div
                key={`${item.id}-${index}`}
                className="flex-shrink-0 mx-2 md:mx-4"
                style={{ minWidth: `${itemWidth}px` }}
              >
                <FurnitureCard product={item} />
              </div>
            ))}
          </motion.div>
        </div>

        <button
          onClick={() => handleScroll("left")}
          className="absolute left-3 max-md:left-2 max-md:top-[127px] top-[165px] transform z-30 bg-white/80 hover:bg-white text-gray-800 max-md:p-2 p-3 border border-black/40 rounded-full transition-all duration-200 shadow-lg"
          aria-label="Scroll categories left"
        >
          <ChevronLeft className="w-5 h-5 max-lg:w-3 max-lg:h-3" />
        </button>

        <button
          onClick={() => handleScroll("right")}
          className="absolute right-3 max-md:right-2 max-md:top-[127px] top-[165px] transform z-30 bg-white/80 hover:bg-white text-gray-800 max-md:p-2 p-3 border border-black/40 rounded-full transition-all duration-200 shadow-lg"
          aria-label="Scroll categories right"
        >
          <ChevronRight className="w-5 h-5 max-lg:w-3 max-lg:h-3" />
        </button>
      </div>
    </section>
  );
}
