"use client";

import Link from "next/link";
import { Mail, Phone } from "lucide-react";

// Custom Instagram SVG (lucide-react doesn't export Instagram)
function InstagramIcon({ size = 14, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill={color} stroke="none" />
    </svg>
  );
}

const footerLinks = [
  {
    heading: "Spaces",
    links: [
      { label: "Modular Kitchen", href: "#spaces" },
      { label: "Bedroom", href: "#spaces" },
      { label: "Living Room", href: "#spaces" },
      { label: "Walk-in Wardrobe", href: "#spaces" },
      { label: "Dining Room", href: "#spaces" },
    ],
  },
  {
    heading: "Studio",
    links: [
      { label: "Our Process", href: "#process" },
      { label: "Client Stories", href: "#stories" },
      { label: "Start a Project", href: "#contact" },
      { label: "Instagram", href: "https://instagram.com/revaainterior" },
    ],
  },
];

export default function Footer() {
  return (
    <footer
      style={{ background: "var(--revaa-walnut)" }}
      aria-label="Revaa Interior footer"
      data-cursor-dark
    >
      {/* Thin separator */}
      <div className="rule-thin-dark" />

      <div className="container-revaa py-20 md:py-28">
        {/* Massive wordmark */}
        <div
          className="overflow-hidden mb-16 md:mb-24"
          aria-hidden="true"
        >
          <p
            className="font-serif font-light text-center select-none"
            style={{
              fontSize: "clamp(4rem, 15vw, 18rem)",
              lineHeight: 0.85,
              color: "rgba(255,255,255,0.06)",
              letterSpacing: "-0.03em",
            }}
          >
            Revaa
          </p>
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-6 mb-20">
          {/* Brand column */}
          <div className="md:col-span-4 flex flex-col gap-6">
            <Link
              href="/"
              className="flex flex-col gap-1 self-start"
              data-cursor="hover"
            >
              <span
                className="font-serif text-3xl font-light"
                style={{ color: "rgba(255,255,255,0.9)" }}
              >
                Revaa
              </span>
              <span
                className="eyebrow"
                style={{ color: "rgba(255,255,255,0.3)" }}
              >
                Interior · Modern Kitchen
              </span>
            </Link>

            <p
              className="body-sm"
              style={{ color: "rgba(255,255,255,0.35)", maxWidth: "28ch" }}
            >
              Designing homes around the lives of the people who live in them.
              Warm. Purposeful. Timeless.
            </p>

            {/* Socials */}
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com/revaainterior"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center border transition-all duration-300"
                style={{ borderColor: "rgba(255,255,255,0.1)" }}
                aria-label="Revaa on Instagram"
                data-cursor="hover"
              >
                <InstagramIcon size={14} color="rgba(255,255,255,0.5)" />
              </a>
              <a
                href="mailto:hello@revaainterior.com"
                className="w-10 h-10 flex items-center justify-center border transition-all duration-300"
                style={{ borderColor: "rgba(255,255,255,0.1)" }}
                aria-label="Email Revaa Interior"
                data-cursor="hover"
              >
                <Mail size={14} color="rgba(255,255,255,0.5)" />
              </a>
              <a
                href="tel:+919999999999"
                className="w-10 h-10 flex items-center justify-center border transition-all duration-300"
                style={{ borderColor: "rgba(255,255,255,0.1)" }}
                aria-label="Call Revaa Interior"
                data-cursor="hover"
              >
                <Phone size={14} color="rgba(255,255,255,0.5)" />
              </a>
            </div>
          </div>

          {/* Nav columns */}
          {footerLinks.map((col) => (
            <div key={col.heading} className="md:col-span-2 md:col-start-auto flex flex-col gap-6">
              <p
                className="eyebrow"
                style={{ color: "rgba(255,255,255,0.3)" }}
              >
                {col.heading}
              </p>
              <nav>
                <ul className="flex flex-col gap-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="font-sans text-sm link-underline"
                        style={{ color: "rgba(255,255,255,0.5)" }}
                        data-cursor="hover"
                        {...(link.href.startsWith("http")
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          ))}

          {/* Contact column */}
          <div className="md:col-span-4 md:col-start-9 flex flex-col gap-6">
            <p
              className="eyebrow"
              style={{ color: "rgba(255,255,255,0.3)" }}
            >
              Get in Touch
            </p>
            <div className="flex flex-col gap-2">
              <p
                className="font-sans text-sm"
                style={{ color: "rgba(255,255,255,0.5)" }}
              >
                hello@revaainterior.com
              </p>
              <p
                className="font-sans text-sm"
                style={{ color: "rgba(255,255,255,0.5)" }}
              >
                www.revaainterior.com
              </p>
              <p
                className="font-sans text-sm"
                style={{ color: "rgba(255,255,255,0.5)" }}
              >
                Mumbai, India
              </p>
            </div>
            <a
              href="#contact"
              className="btn-primary self-start mt-2"
              data-cursor="hover"
            >
              <span>Start a Project</span>
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="rule-thin-dark mb-8" />
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p
            className="body-sm"
            style={{ color: "rgba(255,255,255,0.2)" }}
          >
            © {new Date().getFullYear()} Revaa Interior. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Privacy Policy", "Terms of Service"].map((link) => (
              <a
                key={link}
                href="#"
                className="body-sm link-underline"
                style={{ color: "rgba(255,255,255,0.2)" }}
                data-cursor="hover"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
