"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function PhilosophySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading reveal
      gsap.from(headingRef.current, {
        y: 60,
        opacity: 0,
        duration: 1.4,
        ease: "power3.out",
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 80%",
          once: true,
        },
      });

      // Text reveal
      gsap.from(textRef.current?.querySelectorAll("p") ?? [], {
        y: 30,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 75%",
          once: true,
        },
      });

      // Image parallax
      if (imageRef.current) {
        gsap.to(imageRef.current.querySelector("img"), {
          yPercent: -12,
          ease: "none",
          scrollTrigger: {
            trigger: imageRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.5,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-padding"
      style={{ background: "var(--revaa-ivory)" }}
      aria-labelledby="philosophy-heading"
    >
      <div className="container-revaa">
        {/* Chapter label */}
        <p className="chapter-label mb-16">Chapter II — Philosophy</p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
          {/* Left: Image */}
          <div
            ref={imageRef}
            className="lg:col-span-5 img-reveal-wrapper rounded-none overflow-hidden"
            style={{ aspectRatio: "3/4", position: "relative" }}
            data-cursor="view"
          >
            <Image
              src="/images/sketching.jpg"
              alt="Revaa designer sketching a floor plan"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
              style={{ transform: "scale(1.12)", transformOrigin: "center" }}
            />
            {/* Decorative number */}
            <div
              className="absolute bottom-6 right-6 font-serif text-[6rem] leading-none font-light pointer-events-none"
              style={{ color: "rgba(255,255,255,0.12)" }}
            >
              02
            </div>
          </div>

          {/* Right: Content */}
          <div className="lg:col-span-7 flex flex-col justify-center pt-0 lg:pt-12">
            {/* Large decorative quote mark */}
            <div className="quote-mark mb-0 -ml-4" aria-hidden="true">
              "
            </div>

            <h2
              ref={headingRef}
              id="philosophy-heading"
              className="display-md mb-10"
              style={{
                color: "var(--revaa-charcoal)",
                lineHeight: 1.1,
                marginTop: "-2rem",
              }}
            >
              We don&apos;t simply design interiors.
              <br />
              <em className="font-light" style={{ color: "var(--revaa-taupe)" }}>
                We design the backdrop of everyday life.
              </em>
            </h2>

            <div
              ref={textRef}
              className="flex flex-col gap-6"
            >
              <p className="body-lg" style={{ maxWidth: "44ch" }}>
                Morning coffee. Family dinners. Late-night conversations.
                Celebrations. Quiet evenings.
              </p>
              <p className="body-lg" style={{ maxWidth: "42ch" }}>
                Every space is created around the people who live there — not
                around the camera that photographs it. That&apos;s the Revaa
                difference.
              </p>

              {/* Stats row */}
              <div className="flex items-start gap-12 mt-6 pt-8 border-t" style={{ borderColor: "var(--revaa-sand)" }}>
                {[
                  { num: "200+", label: "Homes Designed" },
                  { num: "8+", label: "Years of Craft" },
                  { num: "100%", label: "Client Satisfaction" },
                ].map((stat) => (
                  <div key={stat.num} className="flex flex-col gap-1">
                    <span className="display-sm" style={{ color: "var(--revaa-charcoal)", fontSize: "clamp(1.75rem, 3vw, 2.5rem)" }}>
                      {stat.num}
                    </span>
                    <span className="eyebrow">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
