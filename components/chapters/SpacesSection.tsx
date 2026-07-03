"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const spaces = [
  {
    id: "kitchen",
    label: "Kitchen",
    num: "01",
    src: "/images/hero-kitchen.jpg",
    alt: "Luxury modular kitchen by Revaa Interior",
    caption: "Warm marble. Brass fixtures. Built for family mornings.",
    width: "w-[380px] md:w-[520px]",
    height: "h-[500px] md:h-[660px]",
  },
  {
    id: "bedroom",
    label: "Bedroom",
    num: "02",
    src: "/images/hero-bedroom.jpg",
    alt: "Serene master bedroom by Revaa Interior",
    caption: "Linen textures. Morning light. Your personal sanctuary.",
    width: "w-[300px] md:w-[420px]",
    height: "h-[420px] md:h-[560px]",
  },
  {
    id: "living",
    label: "Living Room",
    num: "03",
    src: "/images/hero-living.jpg",
    alt: "Luxury living room by Revaa Interior",
    caption: "Where conversations happen. Where memories form.",
    width: "w-[360px] md:w-[500px]",
    height: "h-[480px] md:h-[630px]",
  },
  {
    id: "wardrobe",
    label: "Wardrobe",
    num: "04",
    src: "/images/hero-wardrobe.jpg",
    alt: "Walk-in wardrobe designed by Revaa Interior",
    caption: "Bespoke storage. Beautiful order.",
    width: "w-[280px] md:w-[400px]",
    height: "h-[400px] md:h-[540px]",
  },
  {
    id: "dining",
    label: "Dining",
    num: "05",
    src: "/images/hero-dining.jpg",
    alt: "Elegant dining room by Revaa Interior",
    caption: "Every family dinner, elevated.",
    width: "w-[340px] md:w-[480px]",
    height: "h-[460px] md:h-[620px]",
  },
  {
    id: "office",
    label: "Office",
    num: "06",
    src: "/images/hero-office.jpg",
    alt: "Home office by Revaa Interior",
    caption: "Focused. Minimal. Yours.",
    width: "w-[300px] md:w-[420px]",
    height: "h-[420px] md:h-[560px]",
  },
];

export default function SpacesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      if (!track) return;

      const totalScroll = track.scrollWidth - window.innerWidth;

      // Horizontal scroll pinned
      gsap.to(track, {
        x: -totalScroll,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${totalScroll}`,
          pin: true,
          scrub: 1.2,
          anticipatePin: 1,
          onUpdate: (self) => {
            // Interpolate background color based on scroll progress
            const progress = self.progress;
            if (bgRef.current) {
              const r1 = 247, g1 = 244, b1 = 238; // ivory
              const r2 = 200, g2 = 187, b2 = 168; // stone
              const r = Math.round(r1 + (r2 - r1) * progress);
              const g = Math.round(g1 + (g2 - g1) * progress);
              const b = Math.round(b1 + (b2 - b1) * progress);
              bgRef.current.style.background = `rgb(${r},${g},${b})`;
            }
          },
        },
      });

      // Parallax on each image (simple vertical parallax within the section)
      track.querySelectorAll(".space-img").forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: 0 },
          {
            yPercent: -6,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: () => `+=${totalScroll}`,
              scrub: 2,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="spaces"
      className="overflow-hidden"
      aria-labelledby="spaces-heading"
    >
      <div
        ref={bgRef}
        className="w-full h-full"
        style={{ background: "var(--revaa-ivory)", transition: "background 0.1s" }}
      >
        {/* Section label — pinned top left */}
        <div className="absolute top-10 left-0 right-0 z-10 container-revaa flex items-center justify-between pointer-events-none">
          <p className="chapter-label" style={{ color: "var(--revaa-stone)" }}>
            Chapter III — Designed Around You
          </p>
          <p className="eyebrow" style={{ color: "var(--revaa-stone)" }}>
            Scroll to explore
          </p>
        </div>

        {/* Horizontal track */}
        <div
          ref={trackRef}
          className="flex items-end gap-10 px-[10vw] pb-16"
          style={{ paddingTop: "6rem", width: "max-content" }}
          id="spaces-heading"
        >
          {/* Leading heading */}
          <div className="flex-shrink-0 flex flex-col justify-end pb-8 pr-8 border-r" style={{ borderColor: "var(--revaa-sand)", marginRight: "2rem" }}>
            <h2
              className="display-lg"
              style={{
                color: "var(--revaa-charcoal)",
                maxWidth: "8ch",
                lineHeight: 0.95,
              }}
            >
              Every
              <br />
              Space
              <br />
              <em className="font-light" style={{ color: "var(--revaa-taupe)" }}>
                Tells a
                <br />
                Story
              </em>
            </h2>
          </div>

          {spaces.map((space, i) => (
            <div
              key={space.id}
              className={`flex-shrink-0 flex flex-col gap-4 ${i % 2 === 0 ? "self-end" : "self-start pt-16"}`}
              data-cursor="view"
            >
              {/* Image container */}
              <div
                className={`${space.width} ${space.height} relative overflow-hidden`}
                style={{ flexShrink: 0 }}
              >
                <Image
                  src={space.src}
                  alt={space.alt}
                  fill
                  sizes="(max-width: 768px) 80vw, 500px"
                  className="object-cover space-img"
                  style={{
                    transform: "scale(1.12)",
                    transformOrigin: "center",
                    transition: "transform 0.8s var(--ease-out-expo)",
                  }}
                />

                {/* Hover overlay */}
                <div
                  className="absolute inset-0 flex items-end p-6 opacity-0 hover:opacity-100 transition-opacity duration-500"
                  style={{ background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 60%)" }}
                >
                  <p className="body-sm text-white">{space.caption}</p>
                </div>
              </div>

              {/* Label */}
              <div className="flex items-baseline gap-3">
                <span
                  className="font-serif font-light"
                  style={{ fontSize: "0.7rem", color: "var(--revaa-stone)" }}
                >
                  {space.num}
                </span>
                <span
                  className="font-sans font-medium tracking-widest uppercase text-xs"
                  style={{ color: "var(--revaa-taupe)" }}
                >
                  {space.label}
                </span>
              </div>
            </div>
          ))}

          {/* Trailing space */}
          <div className="flex-shrink-0 w-[10vw]" />
        </div>
      </div>
    </section>
  );
}
