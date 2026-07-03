"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const slides = [
  {
    src: "/images/hero-living.jpg",
    alt: "Luxury living room designed by Revaa Interior",
  },
  {
    src: "/images/hero-bedroom.jpg",
    alt: "Serene master bedroom by Revaa Interior",
  },
  {
    src: "/images/hero-kitchen.jpg",
    alt: "Modern luxury kitchen designed by Revaa Interior",
  },
  {
    src: "/images/hero-dining.jpg",
    alt: "Elegant dining room by Revaa Interior",
  },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrent((p) => (p + 1) % slides.length);
    }, 7000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, []);

  return (
    <section
      id="arrival"
      className="relative w-full overflow-hidden"
      style={{ height: "100dvh" }}
      aria-label="Revaa Interior — Designing Homes Around Your Life"
      data-cursor-dark
    >
      {/* Slideshow */}
      {slides.map((slide, i) => (
        <div
          key={slide.src}
          className="absolute inset-0"
          style={{
            opacity: i === current ? 1 : 0,
            transition: "opacity 2s ease-in-out",
            zIndex: i === current ? 1 : 0,
          }}
          aria-hidden={i !== current}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            priority={i === 0}
            sizes="100vw"
            className="object-cover"
            style={{
              transform: i === current ? "scale(1.05)" : "scale(1)",
              transition: "transform 9s ease-in-out",
            }}
          />
        </div>
      ))}

      {/* Overlay — very subtle vignette only */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.0) 35%, rgba(0,0,0,0.45) 100%)",
        }}
      />

      {/* Centred headline */}
      <div
        className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6"
      >
        <h1
          className="display-xl text-white"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(28px)",
            transition: "opacity 1.4s 0.2s var(--ease-out-expo), transform 1.4s 0.2s var(--ease-out-expo)",
            maxWidth: "14ch",
          }}
        >
          Designing Homes{" "}
          <em style={{ fontStyle: "italic", fontWeight: 300 }}>
            Around Your Life
          </em>
        </h1>

        {/* Single minimal CTA */}
        <a
          href="#contact"
          data-cursor="hover"
          style={{
            opacity: loaded ? 1 : 0,
            marginTop: "2.5rem",
            color: "rgba(255,255,255,0.65)",
            fontFamily: "var(--font-sans)",
            fontSize: "0.6875rem",
            letterSpacing: "0.22em",
            textTransform: "uppercase" as const,
            textDecoration: "none",
            borderBottom: "1px solid rgba(255,255,255,0.3)",
            paddingBottom: "3px",
            transition: "color 0.3s, border-color 0.3s, opacity 1.2s 1s",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.color = "white";
            (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.8)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.65)";
            (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.3)";
          }}
        >
          Begin Your Story
        </a>
      </div>

      {/* Dot progress — bottom centre, very subtle */}
      <div
        className="absolute bottom-8 left-1/2 z-20 flex gap-2"
        style={{
          transform: "translateX(-50%)",
          opacity: loaded ? 1 : 0,
          transition: "opacity 1s 1.6s",
        }}
      >
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Slide ${i + 1}`}
            data-cursor="hover"
            style={{
              width: i === current ? "1.75rem" : "0.375rem",
              height: "2px",
              background: i === current ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.25)",
              border: "none",
              padding: 0,
              transition: "width 0.5s var(--ease-out-expo), background 0.4s",
            }}
          />
        ))}
      </div>
    </section>
  );
}
