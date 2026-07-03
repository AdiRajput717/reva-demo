"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const projects = [
  {
    id: "p1",
    title: "The Mehta Residence",
    location: "Andheri West, Mumbai",
    category: "Complete Home",
    description:
      "A 3BHK transformation that honors the family's love of warmth and morning light. Warm walnut, linen textures, and a kitchen that became the heart of the home.",
    src: "/images/hero-living.jpg",
    alt: "Mehta Residence living area by Revaa Interior",
    year: "2024",
  },
  {
    id: "p2",
    title: "The Sharma Kitchen",
    location: "Borivali, Mumbai",
    category: "Modular Kitchen",
    description:
      "Brass handles. Honed marble. A kitchen where cooking feels like a pleasure, not a chore.",
    src: "/images/hero-kitchen.jpg",
    alt: "Sharma kitchen designed by Revaa Interior",
    year: "2024",
  },
  {
    id: "p3",
    title: "The Kapoor Suite",
    location: "Powai, Mumbai",
    category: "Master Bedroom",
    description:
      "A sanctuary of calm. Every surface chosen to make morning feel like a retreat and evenings feel like rest.",
    src: "/images/hero-bedroom.jpg",
    alt: "Kapoor bedroom suite by Revaa Interior",
    year: "2023",
  },
];

export default function CuratedSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal each project block
      sectionRef.current
        ?.querySelectorAll(".project-block")
        .forEach((block) => {
          gsap.from(block, {
            y: 50,
            opacity: 0,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: block,
              start: "top 80%",
              once: true,
            },
          });
        });

      // Image parallax
      sectionRef.current
        ?.querySelectorAll(".project-img")
        .forEach((img) => {
          gsap.to(img, {
            yPercent: -8,
            ease: "none",
            scrollTrigger: {
              trigger: img,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.5,
            },
          });
        });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="curated"
      className="section-padding"
      style={{ background: "var(--revaa-cream)" }}
      aria-labelledby="curated-heading"
    >
      <div className="container-revaa">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-20 md:mb-28 gap-6">
          <div>
            <p className="chapter-label mb-6">Chapter IV — Curated Spaces</p>
            <h2
              id="curated-heading"
              className="display-md"
              style={{ color: "var(--revaa-charcoal)" }}
            >
              Selected
              <br />
              <em className="font-light" style={{ color: "var(--revaa-taupe)" }}>
                Works
              </em>
            </h2>
          </div>
          <p className="body-lg" style={{ maxWidth: "36ch" }}>
            A few spaces that carry the Revaa signature. Each one a story in
            itself.
          </p>
        </div>

        {/* Projects */}
        <div className="flex flex-col" style={{ gap: "clamp(6rem, 12vw, 14rem)" }}>
          {projects.map((project, i) => (
            <article
              key={project.id}
              className={`project-block grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center ${
                i % 2 === 0 ? "" : "md:[direction:rtl]"
              }`}
            >
              {/* Image */}
              <div
                className={`md:col-span-7 relative overflow-hidden img-reveal-wrapper ${
                  i % 2 === 0 ? "" : "md:[direction:ltr]"
                }`}
                style={{ aspectRatio: "4/3" }}
                data-cursor="view"
              >
                <Image
                  src={project.src}
                  alt={project.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 55vw"
                  className="object-cover project-img"
                  style={{ transform: "scale(1.1)", transformOrigin: "center" }}
                />

                {/* Year badge */}
                <div
                  className="absolute top-6 right-6 eyebrow px-3 py-1.5"
                  style={{
                    background: "rgba(247,244,238,0.85)",
                    backdropFilter: "blur(8px)",
                  }}
                >
                  {project.year}
                </div>
              </div>

              {/* Text */}
              <div
                className={`md:col-span-5 flex flex-col gap-6 ${
                  i % 2 === 0 ? "" : "md:[direction:ltr]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="font-serif font-light"
                    style={{ fontSize: "0.7rem", color: "var(--revaa-stone)" }}
                  >
                    0{i + 1}
                  </span>
                  <div className="rule-thin flex-1" />
                  <span className="eyebrow">{project.category}</span>
                </div>

                <h3
                  className="display-sm"
                  style={{ color: "var(--revaa-charcoal)" }}
                >
                  {project.title}
                </h3>

                <p
                  className="eyebrow"
                  style={{ color: "var(--revaa-stone)", letterSpacing: "0.12em" }}
                >
                  {project.location}
                </p>

                <p
                  className="body-lg"
                  style={{ color: "var(--revaa-taupe)", maxWidth: "38ch" }}
                >
                  {project.description}
                </p>

                <a
                  href="#contact"
                  className="btn-ghost self-start mt-4"
                  data-cursor="hover"
                  style={{ color: "var(--revaa-charcoal)" }}
                >
                  <span>View Details</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
