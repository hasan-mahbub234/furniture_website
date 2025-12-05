"use client";

import { useState, useRef, useEffect } from "react";

export default function SnakeBorderCard({ children, className = "" }) {
  const [borderPosition, setBorderPosition] = useState(0);
  const containerRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const startAnimation = () => {
      let position = 0;
      const perimeter = 2 * (container.offsetWidth + container.offsetHeight);

      const animate = () => {
        position = (position + 3) % perimeter;
        setBorderPosition(position);
        animationRef.current = requestAnimationFrame(animate);
      };

      animationRef.current = requestAnimationFrame(animate);
    };

    const stopAnimation = () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      setBorderPosition(0);
    };

    container.addEventListener("mouseenter", startAnimation);
    container.addEventListener("mouseleave", stopAnimation);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      container.removeEventListener("mouseenter", startAnimation);
      container.removeEventListener("mouseleave", stopAnimation);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden rounded-lg bg-black/20 border border-gray-500 ${className}`}
    >
      <div
        className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: `linear-gradient(90deg, 
            transparent 0%, 
            rgba(255, 255, 255, 0.6) 15%, 
            rgba(255, 255, 255, 0.8) 50%, 
            rgba(255, 255, 255, 0.6) 85%, 
            transparent 100%)`,
          backgroundSize: "30px 100%",
          backgroundPosition: `${borderPosition}px 0`,
          backgroundRepeat: "repeat-y",
          boxShadow: "inset 0 0 20px rgba(255, 255, 255, 0.1)",
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
