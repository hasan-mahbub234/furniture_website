"use client";

import { useState, useRef, useEffect } from "react";

const highlights = [
  {
    id: 1,
    title: "Handcraft Quality",
    description:
      "Each piece is meticulously handcrafted by master artisans with decades of experience. Each piece is meticulously handcrafted by master artisans",
  },
  {
    id: 2,
    title: "Imported Materials",
    description:
      "We source the finest materials from around the world, ensuring uncompromising quality. Each piece is meticulously handcrafted by master artisans",
  },
  {
    id: 3,
    title: "Premium Finishes",
    description:
      "Expert finishing techniques create surfaces that are both beautiful and durable. Each piece is meticulously handcrafted by master artisans",
  },
  {
    id: 4,
    title: "Timeless Craft",
    description:
      "Designs that transcend trends, built to become heirlooms for generations. Each piece is meticulously handcrafted by master artisans",
  },
];

function SnakeBorderCard({ children, className = "" }) {
  const [borderPosition, setBorderPosition] = useState(0);
  const [colorBorderPosition, setColorBorderPosition] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef(null);
  const animationRef = useRef(null);
  const colorAnimationRef = useRef(null);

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

    const startColorAnimation = () => {
      let position = 0;
      const animateColor = () => {
        position = (position - 4) % 200; // Negative for opposite direction
        setColorBorderPosition(position);
        colorAnimationRef.current = requestAnimationFrame(animateColor);
      };

      colorAnimationRef.current = requestAnimationFrame(animateColor);
    };

    const stopAnimation = () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      if (colorAnimationRef.current) {
        cancelAnimationFrame(colorAnimationRef.current);
      }
      setBorderPosition(0);
      setColorBorderPosition(0);
    };

    // Start animations immediately
    startAnimation();
    startColorAnimation();

    const handleMouseEnter = () => {
      setIsHovered(true);
    };

    const handleMouseLeave = () => {
      setIsHovered(false);
    };

    container.addEventListener("mouseenter", handleMouseEnter);
    container.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      if (colorAnimationRef.current) {
        cancelAnimationFrame(colorAnimationRef.current);
      }
      container.removeEventListener("mouseenter", handleMouseEnter);
      container.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden rounded-lg ${className}`}
      style={{
        padding: "1px",
        background: "radial-gradient(circle 430px at 0% 0%, #ffffff, #0c0d0d)",
      }}
    >
      {/* Dot animation - always moving but only visible on hover */}
      <div
        className="absolute z-20"
        style={{
          width: "5px",
          height: "5px",
          backgroundColor: "#fff",
          boxShadow: "0 0 10px #ffffff",
          borderRadius: "100px",
          animation: "moveDot 6s linear infinite",
          opacity: isHovered ? 1 : 0, // Control visibility
          transition: "opacity 0.2s ease-in-out", // Smooth transition
        }}
      />

      {/* Main card container */}
      <div
        className="relative z-10 w-full h-full rounded-lg flex flex-col items-center justify-center"
        style={{
          border: "solid 1px #202222",
          backgroundColor: "black",
          backgroundSize: "20px 20px",
        }}
      >
        {/* Content */}
        <div className="relative z-30 w-full h-full">{children}</div>

        {/* Lines */}
        <div
          className="absolute"
          style={{
            width: "100%",
            height: "1px",
            top: "10%",
            background: "linear-gradient(90deg, #888888 30%, #1d1f1f 70%)",
          }}
        />
        <div
          className="absolute"
          style={{
            width: "100%",
            height: "1px",
            bottom: "10%",
            backgroundColor: "#2c2c2c",
          }}
        />
        <div
          className="absolute left-[9%] md:left-[10%]"
          style={{
            width: "1px",
            height: "100%",
            background: "linear-gradient(180deg, #747474 30%, #222424 70%)",
          }}
        />
        <div
          className="absolute"
          style={{
            width: "1px",
            height: "100%",
            right: "10%",
            backgroundColor: "#2c2c2c",
          }}
        />

        <style jsx>{`
          @keyframes moveDot {
            0%,
            100% {
              top: 10%;
              right: 10%;
            }
            25% {
              top: 10%;
              right: calc(100% - 35px);
            }
            50% {
              top: calc(100% - 30px);
              right: calc(100% - 35px);
            }
            75% {
              top: calc(100% - 30px);
              right: 10%;
            }
          }
        `}</style>
      </div>
    </div>
  );
}

export default function LuxuryHighlights() {
  return (
    <section className="py-10 px-6 bg-black text-white">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h2 className="text-4xl font-lato md:text-6xl font-bold tracking-tighter mb-2">
            Why Choose <br />
            <span className="text-5xl ml-24 md:ml-48 font-extrabold md:text-6xl tracking-tighter mb-2">
              DUAAH
            </span>
          </h2>
          <p className="text-xl text-stone-400 font-nunito max-w-2xl">
            We believe in creating furniture that transcends
            functionality—pieces that inspire, transform, and endure.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((highlight) => (
            <SnakeBorderCard key={highlight.id}>
              <div className="p-8 h-[250px] flex flex-col justify-between">
                <div>
                  <h3
                    className="text-2xl ml-2 font-extrabold mb-1 font-ubuntu"
                    style={{
                      background:
                        "linear-gradient(45deg, #000000 4%, #fff, #000)",
                      backgroundClip: "text",
                      WebkitBackgroundClip: "text",
                      color: "transparent",
                    }}
                  >
                    {highlight.title}
                  </h3>
                  <p className="text-stone-400 ml-2 font-nunito leading-relaxed">
                    {highlight.description}
                  </p>
                </div>
              </div>
            </SnakeBorderCard>
          ))}
        </div>
      </div>
    </section>
  );
}
