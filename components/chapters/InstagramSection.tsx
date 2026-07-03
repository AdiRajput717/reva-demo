"use client";

import { useRef } from "react";

// 8 skeleton reel tiles — all portrait (9:16) for reel feel
const reels = [
  { id: 1, label: "Kitchen Reveal", duration: "0:31" },
  { id: 2, label: "Behind the Scenes", duration: "0:22" },
  { id: 3, label: "Bedroom Transformation", duration: "0:45" },
  { id: 4, label: "Material Selection", duration: "0:18" },
  { id: 5, label: "Living Room Tour", duration: "0:38" },
  { id: 6, label: "The Detail", duration: "0:14" },
  { id: 7, label: "Wardrobe Reveal", duration: "0:29" },
  { id: 8, label: "Client Reaction", duration: "0:52" },
];

// Duplicate for seamless infinite loop
const allReels = [...reels, ...reels];

function ReelTile({ reel }: { reel: (typeof reels)[0] }) {
  return (
    <div
      className="reel-tile group relative flex-shrink-0 overflow-hidden"
      style={{
        width: "220px",
        height: "390px",
        background: "var(--revaa-sand)",
        cursor: "none",
      }}
      data-cursor="play"
    >
      {/* Shimmer skeleton */}
      <div
        className="absolute inset-0 video-skeleton"
        style={{ opacity: 0.7 }}
        aria-hidden
      />

      {/* Subtle dark layer */}
      <div
        className="absolute inset-0"
        style={{ background: "rgba(0,0,0,0.06)" }}
      />

      {/* Play icon — center */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
        <div
          className="w-14 h-14 rounded-full border-2 flex items-center justify-center transition-transform duration-500 group-hover:scale-110"
          style={{ borderColor: "rgba(80,70,168,0.4)", background: "rgba(80,70,168,0.08)" }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--revaa-purple)"
            style={{ marginLeft: "3px" }}
          >
            <path d="M3 2l11 6L3 14V2z" />
          </svg>
        </div>
      </div>

      {/* Top badge */}
      <div
        className="absolute top-3 left-3 px-2 py-1 text-[0.5rem] uppercase tracking-wider font-medium"
        style={{
          background: "rgba(80,70,168,0.15)",
          color: "var(--revaa-purple)",
          border: "1px solid rgba(80,70,168,0.25)",
        }}
      >
        Reel
      </div>

      {/* Duration badge */}
      <div
        className="absolute top-3 right-3 px-2 py-1 text-[0.5rem] font-mono"
        style={{ color: "rgba(0,0,0,0.35)" }}
      >
        {reel.duration}
      </div>

      {/* Hover overlay */}
      <div
        className="absolute inset-0 flex flex-col items-start justify-end p-4 opacity-0 group-hover:opacity-100"
        style={{
          background: "linear-gradient(to top, rgba(30,20,12,0.88) 0%, transparent 55%)",
          transition: "opacity 0.5s cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        <p
          className="font-sans font-medium text-sm text-white tracking-wide leading-tight"
        >
          {reel.label}
        </p>
        <p className="eyebrow mt-1" style={{ color: "rgba(255,255,255,0.45)" }}>
          Video Placeholder
        </p>
      </div>
    </div>
  );
}

export default function InstagramSection() {
  const track1Ref = useRef<HTMLDivElement>(null);

  return (
    <section
      id="instagram"
      className="section-padding overflow-hidden"
      style={{ background: "var(--revaa-cream)" }}
      aria-labelledby="instagram-heading"
    >
      {/* Header */}
      <div className="container-revaa mb-16">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p className="chapter-label mb-6">Chapter VIII — Follow Our Journey</p>
            <h2
              id="instagram-heading"
              className="display-md"
              style={{ color: "var(--revaa-charcoal)" }}
            >
              Behind
              <br />
              <em className="font-light" style={{ color: "var(--revaa-taupe)" }}>
                the Scenes
              </em>
            </h2>
          </div>
          <a
            href="https://www.instagram.com/revaainterior"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost self-start md:self-end"
            data-cursor="hover"
            style={{ color: "var(--revaa-charcoal)" }}
          >
            <span>@revaainterior</span>
          </a>
        </div>
      </div>

      {/* Infinite marquee — Row 1 (left to right direction) */}
      <div
        className="relative overflow-hidden mb-4"
        style={{ maskImage: "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)" }}
        aria-hidden
      >
        <div
          ref={track1Ref}
          className="flex gap-4"
          style={{
            width: "max-content",
            animation: "marqueeLeft 55s linear infinite",
          }}
        >
          {allReels.map((reel, i) => (
            <ReelTile key={`r1-${i}`} reel={reel} />
          ))}
        </div>
      </div>



      {/* Styles */}
      <style jsx global>{`
        @keyframes marqueeLeft {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
