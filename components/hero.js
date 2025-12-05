"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Search, MoveRight } from "lucide-react";

export default function Hero() {
  const words = [
    "Timeless Design",
    "Modern Comfort",
    "Urban Elegance",
    "Artful Living",
  ];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const searchInputRef = useRef(null);

  const handleSearchSubmit = useCallback(() => {
    if (searchValue.trim() !== "") {
      console.log(`Search submitted: ${searchValue}`);

      setSearchValue("");
      searchInputRef.current?.blur();
    } else {
      searchInputRef.current?.focus();
    }
  }, [searchValue]);

  const handleArrowClick = (e) => {
    e.preventDefault();
    handleSearchSubmit();
  };

  useEffect(() => {
    const handleTyping = () => {
      const fullText = words[currentWordIndex];

      if (isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        setTypingSpeed(50);
      } else {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        setTypingSpeed(150);
      }

      if (!isDeleting && currentText === fullText) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && currentText === "") {
        setIsDeleting(false);
        setCurrentWordIndex((prev) => (prev + 1) % words.length);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, words, typingSpeed]);

  const isInputActive = isSearchFocused || searchValue.length > 0;

  return (
    <section className="relative h-[70vh] md:min-h-screen flex items-center justify-center overflow-hidden bg-white">
      <div className="lg:hidden absolute inset-0 w-full h-full z-0">
        <div className="absolute inset-0 h-[60%] bg-black/30 z-10 pointer-events-none"></div>
        <video
          className="w-full h-[60%] object-cover"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/hero-2.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      <div className="max-w-[1350px] mx-auto w-full grid lg:grid-cols-5 gap-16 items-center relative z-10 px-4 lg:px-0">
        <div className="lg:col-span-2 space-y-6 lg:space-y-8 text-left">
          <div className="space-y-4 lg:space-y-6">
            <h1 className=" max-lg:mt-48 font-lato text-4xl lg:text-5xl font-bold tracking-tighter leading-tight text-slate-200  md:text-slate-600">
              Modern Living, <br />
              <span className="md:text-black text-white font-bold lg:ml-8 text-5xl lg:text-6xl inline-block min-h-[1.2em]">
                {currentText}
                <span className="animate-pulse ml-1">|</span>
              </span>
            </h1>

            <p className="max-md:hidden font-quicksand md:text-lg lg:text-xl text-stone-900 font-bold lg:font-semibold">
              Refresh your living space with Duaah Beautifully Natural,
              Intimate, and The Rustic Collection by Duaah Live your life the
              way you want to!
            </p>
          </div>

          <div className="flex flex-col md:flex-row items-baseline gap-4 pt-2 lg:pt-4 lg:max-w-full">
            <button className="animated-button lg:mr-5 bg-white/90 lg:bg-transparent backdrop-blur-sm lg:backdrop-blur-none">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="arr-2"
                viewBox="0 0 24 24"
              >
                <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z"></path>
              </svg>
              <span className="text font-ubuntu">SHOP NOW</span>
              <span className="circle"></span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="arr-1"
                viewBox="0 0 24 24"
              >
                <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z"></path>
              </svg>
            </button>

            <div className="form-control max-w-full md:max-w-[250px] ">
              <input
                required
                type="text"
                className="search-input"
                ref={searchInputRef}
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
              />
              <label className="search-label font-lato">
                <span style={{ transitionDelay: "350ms" }}>S</span>
                <span style={{ transitionDelay: "300ms" }}>e</span>
                <span style={{ transitionDelay: "250ms" }}>a</span>
                <span style={{ transitionDelay: "200ms" }}>r</span>
                <span style={{ transitionDelay: "150ms" }}>c</span>
                <span style={{ transitionDelay: "100ms" }}>h</span>
                <span style={{ transitionDelay: "50ms" }}> </span>
                <span style={{ transitionDelay: "0ms" }}>F</span>
                <span style={{ transitionDelay: "350ms" }}>u</span>
                <span style={{ transitionDelay: "300ms" }}>r</span>
                <span style={{ transitionDelay: "250ms" }}>n</span>
                <span style={{ transitionDelay: "200ms" }}>i</span>
                <span style={{ transitionDelay: "150ms" }}>t</span>
                <span style={{ transitionDelay: "100ms" }}>u</span>
                <span style={{ transitionDelay: "50ms" }}>r</span>
                <span style={{ transitionDelay: "0ms" }}>e</span>
              </label>

              <button
                className={`search-arrow-button ${
                  searchValue.length > 0 ? "opacity-100" : "opacity-0"
                }`}
                aria-label="Submit Search"
                onClick={handleArrowClick}
                disabled={searchValue.length === 0}
              >
                <MoveRight
                  size={20}
                  className={`transition-colors duration-300 ${
                    isSearchFocused ? "text-slate-600" : "text-gray-900" // CHANGED from text-white lg:text-gray-900 to text-gray-900
                  } ${searchValue.length === 0 ? "opacity-50" : ""}`}
                />
              </button>
            </div>
          </div>
        </div>

        <div className="hidden lg:block lg:col-span-3 relative w-full aspect-[4/2.5] rounded-2xl overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-black/10 z-10 pointer-events-none" />

          <video
            className="w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
          >
            <source src="/hero-2.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>

      <style jsx>{`
        .animated-button {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
          padding: 6px 24px;
          border: 4px solid;
          border-color: transparent;
          font-size: 16px;
          background-color: transparent;
          border-radius: 20px;
          font-weight: 600;
          color: black;
          box-shadow: 0 0 0 2px black;
          cursor: pointer;
          overflow: hidden;
          transition: all 0.6s cubic-bezier(0.23, 1, 0.32, 1);
          width: 60%;
        }

        @media (min-width: 1024px) {
          .animated-button {
            width: 40%;
            padding: 8px 24px;
            max-width: none;
          }
        }

        .animated-button svg {
          position: absolute;
          width: 24px;
          fill: black;
          z-index: 9;
          transition: all 0.8s cubic-bezier(0.23, 1, 0.32, 1);
        }

        .animated-button .arr-1 {
          right: 16px;
        }

        .animated-button .arr-2 {
          left: -25%;
        }

        .animated-button .circle {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 20px;
          height: 20px;
          background-color: black;
          border-radius: 50%;
          opacity: 0;
          transition: all 0.8s cubic-bezier(0.23, 1, 0.32, 1);
        }

        .animated-button .text {
          position: relative;
          z-index: 1;
          transform: translateX(-12px);
          transition: all 0.8s cubic-bezier(0.23, 1, 0.32, 1);
        }

        .animated-button:hover {
          box-shadow: 0 0 0 4px black;
          color: white;
          border-radius: 12px;
        }

        .animated-button:hover .arr-1 {
          right: -25%;
        }

        .animated-button:hover .arr-2 {
          left: 16px;
        }

        .animated-button:hover .text {
          transform: translateX(12px);
        }

        .animated-button:hover svg {
          fill: white;
        }

        .animated-button:hover .circle {
          width: 220px;
          height: 220px;
          opacity: 1;
        }

        .animated-button:active {
          scale: 0.95;
          box-shadow: 0 0 0 0px black !important;
        }

        .form-control {
          position: relative;
          margin: 0;
          width: 100%;
          padding-bottom: 30px;
          padding-top: 10px;
        }

        @media (min-width: 1024px) {
          .form-control {
            padding-top: 0;
            padding-bottom: 0;
            margin: 0;
          }
        }

        .search-input {
          background-color: transparent;
          border: 0;
          border-bottom: 2px black solid;
          display: block;
          width: 100%;
          padding: 10px 0;
          font-size: 16px;
          color: black; /* Added to ensure black color by default */
          padding-right: 32px;
          transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        }

        @media (max-width: 1023px) {
          .search-input {
            border-bottom-color: #000;
            color: black; /* Explicitly set to black on small devices */
          }
        }

        .search-input:focus,
        .search-input:valid {
          outline: 0;
          border-bottom-color: #000;
          color: #000;
        }

        .search-label {
          position: absolute;
          top: 10px;
          left: 0;
          pointer-events: none;
        }

        .search-label span {
          display: inline-block;
          font-size: 16px;
          min-width: 5px;
          color: black;
          transition: 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        }

        @media (max-width: 1023px) {
          .search-label span {
            color: #000;
          }
        }

        .search-input:focus + .search-label span,
        .search-input:valid + .search-label span {
          color: #a1a1aa;
          transform: translateY(-20px);
        }

        .search-arrow-button {
          position: absolute;
          right: 0;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          cursor: pointer;
          padding: 4px;
          transition: opacity 0.2s ease-in-out;
          opacity: 1; /* Always visible but with opacity */
        }

        .search-arrow-button:disabled {
          cursor: not-allowed;
          opacity: 0.3;
        }

        .search-arrow-button.visible {
          opacity: 1;
        }
      `}</style>
    </section>
  );
}
