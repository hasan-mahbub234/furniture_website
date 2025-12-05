// Header.jsx

"use client";

import { useEffect, useState, useRef } from "react";
import { ShoppingCart, User } from "lucide-react";
import Image from "next/image";
import HamburgerButton from "./HamburgerButton";

export default function Header() {
  const [isOnWhiteBg, setIsOnWhiteBg] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const getBackgroundColor = (element) => {
      if (!element) return null;

      let currentElement = element;
      let depth = 0;
      let maxDepth = 10;

      while (currentElement && depth < maxDepth) {
        const bgColor = window.getComputedStyle(currentElement).backgroundColor;

        if (
          bgColor !== "rgba(0, 0, 0, 0)" &&
          bgColor !== "transparent" &&
          !bgColor.includes("rgba(0, 0, 0, 0)")
        ) {
          return bgColor;
        }

        currentElement = currentElement.parentElement;
        depth++;
      }

      return "rgb(255, 255, 255)";
    };

    const calculateBrightness = (rgb) => {
      const values = rgb.match(/\d+/g);
      if (!values || values.length < 3) return 255;

      const [r, g, b] = values.map(Number);
      return (r * 299 + g * 587 + b * 114) / 1000;
    };

    const checkBackground = () => {
      if (!headerRef.current) return;

      const headerRect = headerRef.current.getBoundingClientRect();
      const samplePoints = [
        { x: window.innerWidth / 2, y: headerRect.bottom + 5 },
      ];

      let brightnessSum = 0;
      let sampleCount = 0;

      samplePoints.forEach((point) => {
        const element = document.elementFromPoint(point.x, point.y);
        const bgColor = getBackgroundColor(element);
        if (bgColor) {
          const brightness = calculateBrightness(bgColor);
          brightnessSum += brightness;
          sampleCount++;
        }
      });

      if (sampleCount > 0) {
        const avgBrightness = brightnessSum / sampleCount;
        setIsOnWhiteBg(avgBrightness > 128);
      }
    };

    const handleScroll = () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      rafRef.current = requestAnimationFrame(checkBackground);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    const timeoutId = setTimeout(checkBackground, 100);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      clearTimeout(timeoutId);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!isMobileMenuOpen) return;

      // Close menu only if the click is outside the menu AND outside the header/hamburger button
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target) &&
        headerRef.current &&
        !headerRef.current.contains(event.target)
      ) {
        setIsMobileMenuOpen(false);
      }
    };

    const handleEscapeKey = (event) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscapeKey);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscapeKey);
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const headerStyle = isOnWhiteBg
    ? {
        bg: "rgba(255, 255, 255, 0.85)",
        border: "rgb(0, 0, 0)",
        text: "#111827",
        buttonBorder: "rgba(0, 0, 0, 0.25)",
        buttonBg: "rgba(0, 0, 0, 0.08)",
        mobileMenuBg: "rgba(255, 255, 255, 0.95)",
      }
    : {
        bg: "rgba(0, 0, 0, 0.85)",
        border: "rgb(255, 255, 255)",
        text: "#ffffff",
        buttonBorder: "rgba(255, 255, 255, 0.25)",
        buttonBg: "rgba(255, 255, 255, 0.08)",
        mobileMenuBg: "rgba(0, 0, 0, 0.95)",
      };

  const NavLink = ({ href, children }) => (
    <a
      href={href}
      className="text-md font-semibold transition-all duration-300 relative group"
      style={{ color: headerStyle.text }}
    >
      <span className="relative">
        {children}
        <span
          className="absolute left-1/2 -bottom-1 h-[1px] w-0 bg-current transform -translate-x-1/2 transition-all duration-500 group-hover:w-full"
          style={{ backgroundColor: headerStyle.text }}
        />
      </span>
    </a>
  );

  return (
    <>
      <header
        ref={headerRef}
        className="fixed top-0 w-full z-50 backdrop-blur-md transition-all duration-500"
        style={{
          backgroundColor: headerStyle.bg,
          borderBottom: `1px solid ${headerStyle.border}`,
          color: headerStyle.text,
          boxShadow: `0 4px 20px ${headerStyle.bg
            .replace(")", ", 0.1)")
            .replace("rgba", "rgba")}`,
        }}
      >
        <div className="max-w-[1350px] mx-auto px-4 sm:px-6 py-2 lg:py-4 flex items-center justify-between">
          <div className="flex-none lg:hidden">
            <HamburgerButton
              isMenuOpen={isMobileMenuOpen}
              setIsMenuOpen={setIsMobileMenuOpen}
              barColor={headerStyle.text}
              className="p-2"
            />
          </div>

          <div className="flex items-center flex-1 justify-center lg:flex-none lg:justify-start">
            {isOnWhiteBg ? (
              <Image
                src="/logo.webp"
                alt="Logo"
                width={100}
                height={50}
                className="object-cover"
              />
            ) : (
              <Image
                src="/logo-2.png"
                alt="Logo"
                width={100}
                height={50}
                className="object-cover "
              />
            )}
          </div>

          <nav className="hidden font-ubuntu lg:flex items-center gap-8 flex-1 justify-center">
            <NavLink href="#">Living Room</NavLink>
            <NavLink href="#">Bedroom</NavLink>
            <NavLink href="#">Dining</NavLink>
            <NavLink href="#">Office</NavLink>
            <NavLink href="#">Outdoor</NavLink>
          </nav>

          <div className="flex items-center gap-4 flex-none justify-end">
            <button
              className="p-2 transition-all duration-300 hover:opacity-80 hover:scale-110"
              style={{ color: headerStyle.text }}
              aria-label="User account"
            >
              <User size={20} />
            </button>

            <button
              className="p-2 transition-all duration-300 hover:opacity-80 hover:scale-110 relative"
              style={{ color: headerStyle.text }}
              aria-label="Shopping cart"
            >
              <ShoppingCart size={20} />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                0
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        ref={mobileMenuRef}
        className={`fixed top-0 left-0 w-full h-auto pb-4 z-40 backdrop-blur-md transition-all duration-500 lg:hidden ${
          isMobileMenuOpen ? "translate-y-0" : "-translate-y-full"
        }`}
        style={{
          backgroundColor: headerStyle.mobileMenuBg,
          color: headerStyle.text,
          paddingTop: "80px",
        }}
      >
        <div className=" font-semibold font-ubuntu text-lg">
          <nav className="flex flex-col gap-3">
            {[
              "Living Room",
              "Bedroom",
              "Dining",
              "Office",
              "Outdoor",
              "Contact",
            ].map((item) => (
              <a
                key={item}
                href="#"
                className="pl-6 transition-all duration-300 hover:opacity-80 hover:pl-4"
                style={{
                  color: headerStyle.text,
                  borderColor: headerStyle.border,
                }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
}
