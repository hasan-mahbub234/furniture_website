// components/InfiniteScrollCollection.jsx
"use client";

import Link from "next/link";
import { useRef, useState, useEffect } from "react";
import { motion, useAnimationFrame, useMotionValue } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import FurnitureCard from "./furniture-card"; // Assuming this path is correct

// Set a consistent item width for motion calculations
const ITEM_WIDTH = 200; // Adjusted for a typical product card size

function InfiniteScrollCollection({ collectionItems, title }) {
  // Create duplicates for smoother infinite scroll
  const duplicatedItems = collectionItems
    ? [...collectionItems, ...collectionItems, ...collectionItems]
    : [];

  // Motion values and refs
  const x = useMotionValue(0);
  const containerRef = useRef(null);

  // State for interaction and component mounting
  const [isInteracting, setIsInteracting] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  // Scroll speed (can be adjusted)
  const speed = 0.5;

  useEffect(() => {
    setIsMounted(true);
    // Cleanup function
    return () => setIsMounted(false);
  }, []);

  // Automatic scroll using framer-motion's useAnimationFrame
  useAnimationFrame(() => {
    if (
      !isInteracting &&
      isMounted &&
      containerRef.current &&
      collectionItems?.length > 0
    ) {
      const totalWidth = ITEM_WIDTH * collectionItems.length;

      let currentX = x.get();
      currentX -= speed; // Scroll to the left (autoplay)

      // Loop back to the start when the first set of items scrolls off screen
      if (currentX <= -totalWidth) {
        currentX = currentX + totalWidth;
      }

      x.set(currentX);
    }
  });

  // Manual scroll handler
  const handleScroll = (direction) => {
    if (!containerRef.current || !collectionItems?.length) return;

    // Temporarily disable auto-scroll during manual interaction
    setIsInteracting(true);

    const scrollAmount = ITEM_WIDTH * 2; // Scroll by two items at a time
    const totalWidth = ITEM_WIDTH * collectionItems.length;

    let currentX = x.get();

    if (direction === "left") {
      currentX += scrollAmount;
      // Loop back to the end (visually seamless)
      if (currentX > 0) {
        currentX = currentX - totalWidth;
      }
    } else {
      currentX -= scrollAmount;
      // Loop back to the start (visually seamless)
      if (currentX <= -totalWidth) {
        currentX = currentX + totalWidth;
      }
    }

    // Use motion.set for immediate value update
    x.set(currentX);

    // Re-enable auto-scroll after a delay
    setTimeout(() => setIsInteracting(false), 1000);
  };

  return (
    <section className=" max-md:px-2 bg-secondary relative overflow-hidden">
      <div className=" mx-auto">
        {/* Title and Subtitle */}
        <div className="mb-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">
            {title}
          </h2>
        </div>

        {/* Carousel Container */}
        <div className="relative w-full h-[500px] overflow-hidden">
          <motion.div
            className="flex absolute left-0"
            ref={containerRef}
            style={{ x }}
            aria-live="polite"
          >
            {/* Map over duplicated items */}
            {duplicatedItems.map((item, index) => (
              <div
                key={`${item.id}-${index}`}
                className="flex-shrink-0 mx-3"
                style={{ minWidth: `${ITEM_WIDTH}px` }} // Apply item width
                aria-label={`Featured product: ${item.name}`}
              >
                {/* Render the FurnitureCard component */}
                <FurnitureCard product={item} />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Navigation arrows (similar styling as CategoriesSection) */}
        <button
          onClick={() => handleScroll("left")}
          className="absolute left-3 top-[50%] transform -translate-y-1/2 z-30 bg-white/80 hover:bg-white text-gray-800 p-3 border border-black/40 rounded-full transition-all duration-200 shadow-lg"
          aria-label="Scroll collection left"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          onClick={() => handleScroll("right")}
          className="absolute right-3 top-[50%] transform -translate-y-1/2 z-30 bg-white/80 hover:bg-white text-gray-800 p-3 border border-black/40 rounded-full transition-all duration-200 shadow-lg"
          aria-label="Scroll collection right"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </section>
  );
}

export default InfiniteScrollCollection;
