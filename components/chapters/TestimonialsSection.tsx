"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    quote:
      "Revaa didn't just give us a beautiful home. They gave us a space that feels like us. Every corner tells our story. We still pinch ourselves when we walk in.",
    name: "Priya & Rohit Mehta",
    project: "Complete 3BHK Transformation, Andheri",
    stars: 5,
  },
  {
    id: 2,
    quote:
      "The kitchen was always my dream. Revaa made it real — and then made it better than I had imagined. The attention to detail is extraordinary.",
    name: "Sunita Sharma",
    project: "Luxury Modular Kitchen, Borivali",
    stars: 5,
  },
  {
    id: 3,
    quote:
      "What sets Revaa apart is how deeply they listen. They understood what I needed before I could even articulate it. Pure craftsmanship.",
    name: "Arjun Kapoor",
    project: "Master Bedroom & Wardrobe, Powai",
    stars: 5,
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState<"left" | "right">("right");
  const [animating, setAnimating] = useState(false);
  const quoteRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current, {
        opacity: 0,
        y: 30,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const navigate = (dir: "left" | "right") => {
    if (animating) return;
    setAnimating(true);
    setDirection(dir);

    gsap.to(quoteRef.current, {
      opacity: 0,
      x: dir === "right" ? -30 : 30,
      duration: 0.4,
      ease: "power2.in",
      onComplete: () => {
        setCurrent((prev) =>
          dir === "right"
            ? (prev + 1) % testimonials.length
            : (prev - 1 + testimonials.length) % testimonials.length
        );
        gsap.fromTo(
          quoteRef.current,
          { opacity: 0, x: dir === "right" ? 30 : -30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            ease: "power3.out",
            onComplete: () => setAnimating(false),
          }
        );
      },
    });
  };

  const t = testimonials[current];

  return (
    <section
      ref={sectionRef}
      id="stories"
      className="section-padding"
      style={{ background: "var(--revaa-walnut)" }}
      aria-labelledby="testimonials-heading"
      data-cursor-dark
    >
      <div className="container-revaa flex flex-col items-center">
        <p className="chapter-label mb-16 self-center" style={{ color: "rgba(255,255,255,0.3)", justifyContent: "center" }}>
          Chapter VII — Client Stories
        </p>

        <div className="max-w-4xl mx-auto text-center">
          {/* Decorative quote mark */}
          <div
            className="font-serif font-light select-none mb-[-2rem]"
            style={{
              fontSize: "clamp(6rem, 12vw, 14rem)",
              lineHeight: 0.7,
              color: "rgba(255,255,255,0.07)",
            }}
            aria-hidden
          >
            "
          </div>

          {/* Quote */}
          <div ref={quoteRef}>
            <blockquote>
              <p
                id="testimonials-heading"
                className="font-serif font-light"
                style={{
                  fontSize: "clamp(1.4rem, 2.8vw, 2.5rem)",
                  lineHeight: 1.4,
                  color: "rgba(255,255,255,0.88)",
                  letterSpacing: "-0.01em",
                  marginBottom: "2.5rem",
                }}
              >
                &ldquo;{t.quote}&rdquo;
              </p>
            </blockquote>

            {/* Stars */}
            <div className="flex items-center justify-center gap-1 mb-4">
              {Array.from({ length: t.stars }).map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  fill="var(--revaa-purple-lt)"
                  color="var(--revaa-purple-lt)"
                />
              ))}
            </div>

            {/* Attribution */}
            <div className="flex flex-col gap-1">
              <p
                className="font-sans font-medium tracking-wider uppercase text-xs"
                style={{ color: "rgba(255,255,255,0.6)" }}
              >
                {t.name}
              </p>
              <p
                className="eyebrow"
                style={{ color: "rgba(255,255,255,0.3)" }}
              >
                {t.project}
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-14">
            <button
              onClick={() => navigate("left")}
              className="w-12 h-12 flex items-center justify-center border transition-all duration-300 hover:border-white"
              style={{ borderColor: "rgba(255,255,255,0.15)" }}
              aria-label="Previous testimonial"
              data-cursor="hover"
            >
              <ChevronLeft size={16} color="rgba(255,255,255,0.5)" />
            </button>

            {/* Progress dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > current ? "right" : "left");
                    if (i !== current) navigate(i > current ? "right" : "left");
                  }}
                  className="h-px transition-all duration-500"
                  style={{
                    width: i === current ? "2.5rem" : "1.25rem",
                    background:
                      i === current
                        ? "rgba(255,255,255,0.7)"
                        : "rgba(255,255,255,0.2)",
                  }}
                  aria-label={`Go to testimonial ${i + 1}`}
                  data-cursor="hover"
                />
              ))}
            </div>

            <button
              onClick={() => navigate("right")}
              className="w-12 h-12 flex items-center justify-center border transition-all duration-300 hover:border-white"
              style={{ borderColor: "rgba(255,255,255,0.15)" }}
              aria-label="Next testimonial"
              data-cursor="hover"
            >
              <ChevronRight size={16} color="rgba(255,255,255,0.5)" />
            </button>
          </div>

          {/* Counter */}
          <p
            className="eyebrow mt-6"
            style={{ color: "rgba(255,255,255,0.2)" }}
          >
            {String(current + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
          </p>
        </div>
      </div>
    </section>
  );
}
