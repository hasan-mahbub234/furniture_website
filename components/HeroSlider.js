"use client";

import { useEffect, useRef, useState } from "react";

const images = [
  {
    src: "/Bedroom.jpg",
    title: "Serene Bedroom",
    subtitle: "Elegant Retreat",
    description:
      "Experience ultimate comfort in our thoughtfully designed bedroom sanctuary.",
  },
  {
    src: "/Garden.jpg",
    title: "Blooming Garden",
    subtitle: "Nature's Canvas",
    description:
      "Immerse yourself in our vibrant garden oasis with curated landscaping.",
  },
  {
    src: "/Hallway.jpg",
    title: "Grand Hallway",
    subtitle: "Architectural Marvel",
    description:
      "Walk through space and light with stunning architectural details.",
  },
  {
    src: "/hero-4.webp",
    title: "Modern Living",
    subtitle: "Contemporary Design",
    description:
      "Discover perfect harmony of form and function in modern spaces.",
  },
  {
    src: "/home.webp",
    title: "Dream Home",
    subtitle: "Your Sanctuary",
    description:
      "Welcome to perfection combining luxury, comfort and timeless design.",
  },
];

export default function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      const { top, height } = containerRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const scrollDistance = -top;
      const scrollableDistance = height - viewportHeight;

      if (scrollableDistance <= 0) return;

      const progress = Math.max(
        0,
        Math.min(scrollDistance / scrollableDistance, 1)
      );
      const index = Math.floor(progress * (images.length - 0.01));

      setCurrentIndex(index);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div
        ref={containerRef}
        style={{ height: `${images.length * 100}vh` }}
        className="relative"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
          {/* Card Carousel Container */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-full max-w-6xl h-[70vh] mx-auto">
              {/* All images as cards */}
              {images.map((image, index) => {
                // Calculate position based on current index
                let position = "next";
                if (index === currentIndex) {
                  position = "active";
                } else if (
                  index === currentIndex - 1 ||
                  (currentIndex === 0 && index === images.length - 1)
                ) {
                  position = "prev";
                }

                // Calculate offset for sliding effect
                let translateX = 0;
                let scale = 1;
                let zIndex = 10;
                let opacity = 1;
                let blur = "blur(0px)";

                if (position === "active") {
                  translateX = 0;
                  scale = 1;
                  zIndex = 30;
                  opacity = 1;
                } else if (position === "prev") {
                  translateX = "-50%";
                  scale = 0.85;
                  zIndex = 20;
                  opacity = 0.2;
                  blur = "blur(2px)";
                } else {
                  translateX = "50%";
                  scale = 0.85;
                  zIndex = 20;
                  opacity = 0.7;
                  blur = "blur(2px)";
                }

                return (
                  <div
                    key={image.src}
                    className="absolute top-1/2 left-1/2 w-[90%] md:w-[70%] lg:w-[60%] h-full transition-all duration-700 ease-out"
                    style={{
                      transform: `translate(${translateX}, -50%) scale(${scale})`,
                      zIndex: zIndex,
                      opacity: opacity,
                      filter: blur,
                    }}
                  >
                    {/* Card Container */}
                    <div className="relative w-full h-full rounded-tr-[150px] overflow-hidden shadow-2xl">
                      {/* Card border/background effect */}
                      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent border border-white/20 rounded-3xl" />

                      {/* Image container */}
                      <div className="relative w-full h-full">
                        {/* Image */}
                        <img
                          src={image.src}
                          alt={`Slide ${index + 1}`}
                          className="absolute inset-0 w-full h-full object-cover"
                        />

                        {/* Fallback background */}
                        <div
                          className="absolute inset-0 -z-10"
                          style={{
                            background: `linear-gradient(135deg, hsl(${
                              index * 60
                            }, 70%, 85%), hsl(${index * 60 + 30}, 70%, 75%))`,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Left Side Text Content - Behind/around left arrow */}
              <div className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 w-1/3 min-w-[200px]">
                <div className="bg-gradient-to-r from-white/20 via-black/70 to-transparent backdrop-blur-lg rounded-xl p-6 md:p-8 border border-white/10 shadow-2xl">
                  {/* Main Title */}
                  <h1 className="text-3xl md:text-4xl font-ubuntu lg:text-6xl font-bold text-white mb-14 font-playfair tracking-tight">
                    {images[currentIndex].title}
                  </h1>

                  {/* Description */}
                  <p className="text-base md:text-lg lg:text-xl text-white/90 font-poppins font-light leading-relaxed mb-6">
                    {images[currentIndex].description}
                  </p>

                  {/* Current slide indicator */}
                  <div className="flex items-center space-x-3">
                    <div className="text-white font-poppins">
                      <span className="text-2xl md:text-3xl font-bold">
                        {currentIndex + 1}
                      </span>
                      <span className="mx-1 text-white/60">/</span>
                      <span className="text-white/60">{images.length}</span>
                    </div>
                    <div className="flex-1 h-px bg-gradient-to-r from-white/30 to-transparent"></div>
                  </div>
                </div>
              </div>

              {/* Navigation arrows */}
              <button
                onClick={() => {
                  if (containerRef.current) {
                    const prevIndex =
                      currentIndex === 0 ? images.length - 1 : currentIndex - 1;
                    const sectionHeight = window.innerHeight;
                    const targetScroll =
                      containerRef.current.offsetTop +
                      sectionHeight * prevIndex;
                    window.scrollTo({
                      top: targetScroll,
                      behavior: "smooth",
                    });
                  }
                }}
                className="absolute left-4 md:left-8 top-1/2 transform -translate-y-1/2 z-40 bg-white/20 backdrop-blur-sm hover:bg-white/30 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 border border-white/30 hover:border-white/50 hover:scale-110"
                aria-label="Previous image"
              >
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>

              <button
                onClick={() => {
                  if (containerRef.current) {
                    const nextIndex =
                      currentIndex === images.length - 1 ? 0 : currentIndex + 1;
                    const sectionHeight = window.innerHeight;
                    const targetScroll =
                      containerRef.current.offsetTop +
                      sectionHeight * nextIndex;
                    window.scrollTo({
                      top: targetScroll,
                      behavior: "smooth",
                    });
                  }
                }}
                className="absolute right-4 md:right-8 top-1/2 transform -translate-y-1/2 z-40 bg-white/20 backdrop-blur-sm hover:bg-white/30 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 border border-white/30 hover:border-white/50 hover:scale-110"
                aria-label="Next image"
              >
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Bottom Navigation Dots */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 pointer-events-auto">
            <div className="flex items-center space-x-4 bg-black/50 backdrop-blur-sm rounded-full px-6 py-3 border border-white/20">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    if (containerRef.current) {
                      const sectionHeight = window.innerHeight;
                      const targetScroll =
                        containerRef.current.offsetTop + sectionHeight * index;
                      window.scrollTo({
                        top: targetScroll,
                        behavior: "smooth",
                      });
                    }
                  }}
                  className={`transition-all duration-300 ${
                    index === currentIndex
                      ? "text-white"
                      : "text-white/40 hover:text-white/80"
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <div
                      className={`rounded-full transition-all duration-300 ${
                        index === currentIndex
                          ? "w-8 h-2 bg-gradient-to-r from-white to-white/80"
                          : "w-4 h-1 bg-white/40 hover:bg-white/60"
                      }`}
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
