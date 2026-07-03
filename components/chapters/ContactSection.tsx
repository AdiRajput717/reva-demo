"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Send } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const spaceTypes = [
  "Complete Home Design",
  "Modular Kitchen",
  "Master Bedroom",
  "Living Room",
  "Walk-in Wardrobe",
  "Dining Room",
  "Home Office",
  "Other",
];

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    spaceType: "",
    message: "",
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headingRef.current, {
        y: 50,
        opacity: 0,
        duration: 1.4,
        ease: "power3.out",
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="section-padding relative overflow-hidden"
      style={{ background: "var(--revaa-ivory)" }}
      aria-labelledby="contact-heading"
    >
      {/* Blueprint texture */}
      <div className="blueprint-bg absolute inset-0" aria-hidden />

      <div className="container-revaa relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          {/* Left — Emotional heading */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-12">
            <div>
              <p className="chapter-label mb-10">Chapter IX — Begin Your Story</p>
              <h2
                ref={headingRef}
                id="contact-heading"
                className="display-lg"
                style={{
                  color: "var(--revaa-charcoal)",
                  lineHeight: 0.95,
                }}
              >
                Let&apos;s
                <br />
                Design
                <br />
                <em
                  className="font-light"
                  style={{ color: "var(--revaa-purple)" }}
                >
                  Your Story
                </em>
              </h2>
            </div>

            <div className="flex flex-col gap-6">
              <div className="rule-thin" />
              <div className="flex flex-col gap-1">
                <p className="eyebrow">Studio</p>
                <p
                  className="font-sans text-sm"
                  style={{ color: "var(--revaa-taupe)" }}
                >
                  Revaa Interior, Mumbai
                </p>
                <p
                  className="font-sans text-sm"
                  style={{ color: "var(--revaa-taupe)" }}
                >
                  www.revaainterior.com
                </p>
              </div>
              <div className="flex flex-col gap-1">
                <p className="eyebrow">Hours</p>
                <p
                  className="font-sans text-sm"
                  style={{ color: "var(--revaa-taupe)" }}
                >
                  Mon–Sat, 10am – 7pm
                </p>
              </div>
            </div>
          </div>

          {/* Right — Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div
                className="flex flex-col items-center justify-center h-full gap-6 text-center py-24"
                style={{ animation: "fadeUp 0.8s ease-out" }}
              >
                <div
                  className="w-16 h-16 flex items-center justify-center border"
                  style={{ borderColor: "var(--revaa-purple)" }}
                >
                  <Send size={20} color="var(--revaa-purple)" />
                </div>
                <h3
                  className="display-sm"
                  style={{ color: "var(--revaa-charcoal)" }}
                >
                  Thank you.
                </h3>
                <p
                  className="body-lg"
                  style={{ maxWidth: "36ch", color: "var(--revaa-taupe)" }}
                >
                  We&apos;ve received your story. Our team will be in touch within
                  24 hours.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-10"
                noValidate
              >
                {/* Name + Email row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="form-field">
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      placeholder=" "
                      value={form.name}
                      onChange={handleChange}
                      aria-label="Your name"
                    />
                    <label htmlFor="name">Your Name *</label>
                  </div>
                  <div className="form-field">
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      placeholder=" "
                      value={form.email}
                      onChange={handleChange}
                      aria-label="Email address"
                    />
                    <label htmlFor="email">Email Address *</label>
                  </div>
                </div>

                {/* Phone + Space type row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="form-field">
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      placeholder=" "
                      value={form.phone}
                      onChange={handleChange}
                      aria-label="Phone number"
                    />
                    <label htmlFor="phone">Phone Number</label>
                  </div>
                  <div className="form-field">
                    <select
                      id="spaceType"
                      name="spaceType"
                      value={form.spaceType}
                      onChange={handleChange}
                      aria-label="Space type"
                      style={{
                        appearance: "none",
                        paddingTop: "1.5rem",
                        paddingBottom: "0.75rem",
                      }}
                    >
                      <option value="" disabled>Select space type</option>
                      {spaceTypes.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                    <label
                      htmlFor="spaceType"
                      style={{
                        top: form.spaceType ? "0" : "1.5rem",
                        fontSize: form.spaceType ? "0.625rem" : "0.875rem",
                        letterSpacing: form.spaceType ? "0.12em" : "0.05em",
                        textTransform: form.spaceType ? "uppercase" : "none",
                        color: form.spaceType
                          ? "var(--revaa-purple)"
                          : "var(--revaa-stone)",
                      }}
                    >
                      Space Type
                    </label>
                  </div>
                </div>

                {/* Message */}
                <div className="form-field">
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder=" "
                    value={form.message}
                    onChange={handleChange}
                    aria-label="Tell us about your project"
                    style={{ resize: "none" }}
                  />
                  <label htmlFor="message">
                    Tell us about your dream space...
                  </label>
                </div>

                {/* Submit */}
                <div className="flex items-center justify-between pt-4 border-t" style={{ borderColor: "var(--revaa-sand)" }}>
                  <p className="body-sm" style={{ maxWidth: "28ch" }}>
                    We respond within 24 hours. No commitment required.
                  </p>
                  <button
                    type="submit"
                    className="btn-primary"
                    data-cursor="hover"
                  >
                    <span>Send Message</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
