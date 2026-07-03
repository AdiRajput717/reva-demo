"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { X, Menu } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const navLinks = [
  { label: "Spaces", href: "#spaces" },
  { label: "Process", href: "#process" },
  { label: "Stories", href: "#stories" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const trigger = ScrollTrigger.create({
      start: "top+=80",
      onEnter: () => setScrolled(true),
      onLeaveBack: () => setScrolled(false),
    });

    return () => trigger.kill();
  }, []);

  const scrolledClasses = scrolled
    ? "bg-[rgba(247,244,238,0.88)] backdrop-blur-md shadow-sm py-4"
    : "bg-transparent py-6";

  return (
    <>
      <header
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${scrolledClasses}`}
        style={{ transitionTimingFunction: "cubic-bezier(0.25, 0.1, 0.0, 1.0)" }}
      >
        <nav className="container-revaa flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex flex-col gap-0 link-underline"
            data-cursor="hover"
          >
            <span
              className="font-serif text-2xl md:text-3xl font-light tracking-[-0.02em] leading-none"
              style={{
                color: scrolled ? "var(--revaa-charcoal)" : "white",
                transition: "color 0.6s",
              }}
            >
              Revaa
            </span>
            <span
              className="text-[0.5rem] tracking-[0.22em] uppercase font-sans font-medium"
              style={{
                color: scrolled ? "var(--revaa-taupe)" : "rgba(255,255,255,0.6)",
                transition: "color 0.6s",
              }}
            >
              Interior
            </span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="eyebrow link-underline"
                  data-cursor="hover"
                  style={{
                    color: scrolled ? "var(--revaa-taupe)" : "rgba(255,255,255,0.7)",
                    transition: "color 0.6s",
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-4">
            <a
              href="#contact"
              className="btn-primary hidden md:inline-flex"
              data-cursor="hover"
              style={{
                background: scrolled ? "var(--revaa-purple)" : "rgba(255,255,255,0.12)",
                border: scrolled ? "none" : "1px solid rgba(255,255,255,0.3)",
                transition: "background 0.6s, border 0.6s",
              }}
            >
              <span>Start a Project</span>
            </a>

            <button
              onClick={() => setMenuOpen(true)}
              className="md:hidden p-2"
              aria-label="Open menu"
              data-cursor="hover"
              style={{ color: scrolled ? "var(--revaa-charcoal)" : "white" }}
            >
              <Menu size={20} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-[60] transition-all duration-700 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        style={{
          background: "var(--revaa-walnut)",
          transitionTimingFunction: "cubic-bezier(0.25, 0.1, 0.0, 1.0)",
        }}
      >
        <div className="container-revaa h-full flex flex-col justify-between py-8">
          <div className="flex items-center justify-between">
            <span className="font-serif text-3xl text-white font-light">Revaa</span>
            <button
              onClick={() => setMenuOpen(false)}
              className="p-2 text-white"
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          </div>

          <nav className="flex flex-col gap-8">
            {navLinks.map((link, i) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-serif text-5xl font-light text-white link-underline"
                style={{
                  transitionDelay: menuOpen ? `${i * 80}ms` : "0ms",
                  transform: menuOpen ? "translateX(0)" : "translateX(-20px)",
                  opacity: menuOpen ? 1 : 0,
                  transition: "transform 0.6s, opacity 0.6s",
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-4">
            <div className="rule-thin-dark" />
            <p className="body-sm text-[var(--revaa-stone)]">
              www.revaainterior.com
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
