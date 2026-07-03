"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const steps = [
  {
    num: "01",
    title: "Measurements",
    description:
      "We begin with site visits and precise measurements. Every wall, window, and corner becomes part of our blueprint — the foundation everything else is built on.",
    image: "/images/blueprint.jpg",
  },
  {
    num: "02",
    title: "Concept",
    description:
      "Your lifestyle, your preferences, your story — translated into a design concept. Mood boards, material references, and first sketches.",
    image: "/images/sketching.jpg",
  },
  {
    num: "03",
    title: "Layout",
    description:
      "Space planning done with purpose. Where you move, how light falls, where family gathers — all considered before a single panel is fixed.",
    image: "/images/blueprint.jpg",
  },
  {
    num: "04",
    title: "Materials",
    description:
      "Warm woods. Honed stones. Handcrafted hardware. Every material selected in person — touched, seen in natural light, and approved by you.",
    image: "/images/materials.jpg",
  },
  {
    num: "05",
    title: "Final Render",
    description:
      "A photorealistic preview of your future home. Walk through every room before a single nail is placed.",
    image: "/images/hero-living.jpg",
  },
];

export default function ProcessSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: `+=${steps.length * 100}%`,
          pin: true,
          scrub: 1,
          onUpdate: (self) => {
            const p = self.progress;
            setProgress(p);
            const step = Math.min(
              steps.length - 1,
              Math.floor(p * steps.length)
            );
            setActiveStep(step);
          },
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const step = steps[activeStep];

  return (
    <section
      ref={sectionRef}
      id="process"
      style={{ background: "var(--revaa-ivory)" }}
      aria-labelledby="process-heading"
    >
      <div
        ref={wrapperRef}
        className="w-full"
        style={{ height: "100dvh", overflow: "hidden" }}
      >
        {/* Blueprint grid background */}
        <div className="blueprint-bg absolute inset-0" aria-hidden="true" />

        <div className="container-revaa h-full flex flex-col justify-between py-12 relative z-10">
          {/* Header */}
          <div className="flex items-end justify-between">
            <div>
              <p className="chapter-label mb-4">Chapter V — Our Process</p>
              <h2
                id="process-heading"
                className="display-md"
                style={{ color: "var(--revaa-charcoal)" }}
              >
                Craft
                <br />
                <em className="font-light" style={{ color: "var(--revaa-taupe)" }}>
                  Perfected
                </em>
              </h2>
            </div>

            {/* Step counter */}
            <div className="text-right">
              <span
                className="font-serif font-light"
                style={{
                  fontSize: "clamp(3rem, 7vw, 7rem)",
                  color: "var(--revaa-sand)",
                  lineHeight: 1,
                }}
              >
                {step.num}
              </span>
            </div>
          </div>

          {/* Main content area */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center flex-1 py-8">
            {/* Image */}
            <div
              className="relative overflow-hidden"
              style={{ aspectRatio: "4/3" }}
              data-cursor="view"
            >
              {steps.map((s, i) => (
                <div
                  key={s.num}
                  className="absolute inset-0 transition-opacity duration-700"
                  style={{ opacity: i === activeStep ? 1 : 0 }}
                >
                  <Image
                    src={s.image}
                    alt={s.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                    priority={i === 0}
                  />
                </div>
              ))}

              {/* Step overlay */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(80,70,168,0.08) 0%, transparent 60%)",
                }}
              />
            </div>

            {/* Step info */}
            <div className="flex flex-col gap-6">
              {/* Step navigation */}
              <div className="flex items-center gap-0">
                {steps.map((s, i) => (
                  <button
                    key={s.num}
                    className="flex-1 flex flex-col gap-2 py-3 pr-4 text-left"
                    aria-label={`Step ${s.num}: ${s.title}`}
                    data-cursor="hover"
                    onClick={() => setActiveStep(i)}
                  >
                    <span
                      className="eyebrow transition-colors duration-300"
                      style={{
                        color:
                          i === activeStep
                            ? "var(--revaa-purple)"
                            : "var(--revaa-stone)",
                      }}
                    >
                      {s.num}
                    </span>
                    <div
                      className="w-full h-px transition-all duration-500"
                      style={{
                        background:
                          i === activeStep
                            ? "var(--revaa-purple)"
                            : "var(--revaa-sand)",
                        height: i === activeStep ? "2px" : "1px",
                      }}
                    />
                  </button>
                ))}
              </div>

              {/* Active step content */}
              <div
                key={activeStep}
                style={{
                  animation: "fadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
                }}
              >
                <h3
                  className="display-sm mb-4"
                  style={{ color: "var(--revaa-charcoal)" }}
                >
                  {step.title}
                </h3>
                <p
                  className="body-lg"
                  style={{ color: "var(--revaa-taupe)", maxWidth: "40ch" }}
                >
                  {step.description}
                </p>
              </div>
            </div>
          </div>

          {/* Progress bar at bottom */}
          <div className="flex flex-col gap-3">
            <div className="rule-thin" />
            <div className="flex items-center gap-4">
              <span className="eyebrow" style={{ color: "var(--revaa-stone)" }}>
                Progress
              </span>
              <div
                className="flex-1 h-px"
                style={{ background: "var(--revaa-sand)" }}
              >
                <div
                  className="h-full transition-all duration-300"
                  style={{
                    background: "var(--revaa-purple)",
                    width: `${Math.round(progress * 100)}%`,
                  }}
                />
              </div>
              <span className="eyebrow" style={{ color: "var(--revaa-stone)" }}>
                {Math.round(progress * 100)}%
              </span>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
