"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(hover: none)").matches) return;

    const dot = dotRef.current!;
    const ring = ringRef.current!;
    const label = labelRef.current!;

    let mouseX = -100, mouseY = -100;
    let ringX = -100, ringY = -100;

    const moveDot = gsap.quickTo(dot, "x", { duration: 0.08, ease: "none" });
    const moveDotY = gsap.quickTo(dot, "y", { duration: 0.08, ease: "none" });
    const moveRing = gsap.quickTo(ring, "x", { duration: 0.22, ease: "power2.out" });
    const moveRingY = gsap.quickTo(ring, "y", { duration: 0.22, ease: "power2.out" });

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      moveDot(mouseX);
      moveDotY(mouseY);
      moveRing(mouseX);
      moveRingY(mouseY);
    };

    const onEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const cursorType = target.closest("[data-cursor]")?.getAttribute("data-cursor");
      const isDark = target.closest("[data-cursor-dark]");

      // Reset
      ring.className = "cursor-ring";
      dot.className = "cursor-dot";
      label.textContent = "";

      if (isDark) {
        ring.classList.add("cursor-dark");
        dot.classList.add("cursor-dark");
      }

      if (cursorType === "view") {
        ring.classList.add("cursor-view");
        label.textContent = "View";
      } else if (cursorType === "play") {
        ring.classList.add("cursor-play");
        label.textContent = "Play";
      } else if (cursorType === "hover") {
        ring.classList.add("is-hovering");
      }
    };

    const onLeave = () => {
      ring.className = "cursor-ring";
      dot.className = "cursor-dot";
      label.textContent = "";
    };

    document.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onEnter);
    document.addEventListener("mouseout", onLeave);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onEnter);
      document.removeEventListener("mouseout", onLeave);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true">
        <span ref={labelRef} className="cursor-label" />
      </div>
    </>
  );
}
