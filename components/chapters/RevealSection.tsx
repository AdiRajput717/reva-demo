"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function RevealSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const textTopRef = useRef<HTMLDivElement>(null);
  const textBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const container = containerRef.current;
      if (!container) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=200%",
          pin: true,
          scrub: 1.5,
          anticipatePin: 1,
        },
      });

      // Expand container
      tl.to(
        container,
        {
          width: "100%",
          borderRadius: 0,
          duration: 1,
          ease: "none",
        },
        0
      );

      // Text splits
      if (textTopRef.current) {
        tl.to(
          textTopRef.current,
          { y: -60, opacity: 0, duration: 0.5, ease: "none" },
          0
        );
      }
      if (textBottomRef.current) {
        tl.to(
          textBottomRef.current,
          { y: 60, opacity: 0, duration: 0.5, ease: "none" },
          0
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="reveal"
      className="relative overflow-hidden"
      style={{
        background: "var(--revaa-charcoal)",
        minHeight: "100dvh",
      }}
      aria-label="Chapter VI — The Reveal"
      data-cursor-dark
    >
      {/* Chapter label */}
      <div className="absolute top-10 left-0 right-0 z-20 container-revaa">
        <p className="chapter-label" style={{ color: "rgba(255,255,255,0.3)" }}>
          Chapter VI — The Reveal
        </p>
      </div>

      {/* Centering wrapper */}
      <div className="w-full h-full flex flex-col items-center justify-center gap-8 py-12 relative z-10" style={{ minHeight: "100dvh" }}>
        {/* Top text */}
        <div
          ref={textTopRef}
          className="text-center px-8"
          aria-hidden
        >
          <p
            className="font-serif font-light text-white"
            style={{ fontSize: "clamp(1.2rem, 2.5vw, 2rem)", letterSpacing: "-0.01em", opacity: 0.6 }}
          >
            The moment your home
          </p>
        </div>

        {/* Video container — expands on scroll */}
        <div
          ref={containerRef}
          className="relative overflow-hidden flex-shrink-0"
          style={{
            width: "clamp(300px, 65vw, 900px)",
            aspectRatio: "16/9",
            borderRadius: "12px",
            background: "var(--revaa-graphite)",
          }}
          data-cursor="play"
        >
          {/* Video skeleton / placeholder */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center gap-6"
            style={{ background: "var(--revaa-graphite)" }}
          >
            {/* Shimmer lines to suggest video */}
            <div className="w-full h-full relative overflow-hidden">
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(135deg, #2E2B28 0%, #1A1814 40%, #252220 70%, #2E2B28 100%)",
                }}
              />
              {/* Interior silhouette placeholder */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                {/* Play icon circle */}
                <div
                  className="w-16 h-16 rounded-full border-2 flex items-center justify-center"
                  style={{ borderColor: "rgba(255,255,255,0.2)" }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="white"
                    style={{ opacity: 0.5, marginLeft: "3px" }}
                  >
                    <path d="M3 2l13 7L3 16V2z" />
                  </svg>
                </div>
                <p
                  className="eyebrow"
                  style={{ color: "rgba(255,255,255,0.3)" }}
                >
                  Cinematic Walkthrough
                </p>
                <p
                  className="body-sm text-center"
                  style={{ color: "rgba(255,255,255,0.2)", maxWidth: "28ch" }}
                >
                  {/* Swap note for client */}
                  Video placeholder — replace with client&apos;s cinematic reel
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom text */}
        <div
          ref={textBottomRef}
          className="text-center px-8"
        >
          <h2
            className="display-lg text-white"
            style={{ lineHeight: 0.95 }}
          >
            comes alive
          </h2>
        </div>
      </div>
    </section>
  );
}
