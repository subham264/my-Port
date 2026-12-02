"use client";

import gsap from "gsap";
import { useEffect, useRef, useState } from "react";

interface IntroGateProps {
  onEnter: () => void;
}

export default function IntroGate({ onEnter }: IntroGateProps) {
  const gateRef = useRef<HTMLDivElement>(null);
  const monogramRef = useRef<HTMLDivElement>(null);
  const metaLayerRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

  const [exiting, setExiting] = useState(false);
  const [hidden, setHidden] = useState(false);
  const exitingRef = useRef(false);

  // Subtle 2.5D mouse-tracking parallax on desktop (disabled on touch devices)
  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (isTouch || prefersReduced) return;

    const monogramEl = monogramRef.current;
    const metaEl = metaLayerRef.current;
    if (!monogramEl || !metaEl) return;

    const xMono = gsap.quickTo(monogramEl, "x", {
      duration: 0.9,
      ease: "power3.out",
    });
    const yMono = gsap.quickTo(monogramEl, "y", {
      duration: 0.9,
      ease: "power3.out",
    });
    const rotY = gsap.quickTo(monogramEl, "rotationY", {
      duration: 0.9,
      ease: "power3.out",
    });
    const rotX = gsap.quickTo(monogramEl, "rotationX", {
      duration: 0.9,
      ease: "power3.out",
    });

    const xMeta = gsap.quickTo(metaEl, "x", {
      duration: 0.7,
      ease: "power3.out",
    });
    const yMeta = gsap.quickTo(metaEl, "y", {
      duration: 0.7,
      ease: "power3.out",
    });

    const handleMove = (e: PointerEvent) => {
      if (exitingRef.current) return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;

      xMono(-nx * 36);
      yMono(-ny * 24);
      rotY(nx * 7);
      rotX(-ny * 5);

      xMeta(nx * 26);
      yMeta(ny * 18);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  const handleEnterClick = () => {
    if (exitingRef.current || exiting) return;
    exitingRef.current = true;
    setExiting(true);
    onEnter();

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReduced) {
      setHidden(true);
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => setHidden(true),
    });

    if (ctaRef.current) {
      tl.to(ctaRef.current, { opacity: 0, y: 18, duration: 0.3 }, 0);
    }
    if (metaLayerRef.current) {
      tl.to(
        metaLayerRef.current,
        { opacity: 0, scale: 1.04, duration: 0.55, ease: "power2.inOut" },
        0,
      );
    }
    if (monogramRef.current) {
      tl.to(
        monogramRef.current,
        { scale: 1.32, opacity: 0, duration: 0.95, ease: "power3.inOut" },
        0.04,
      );
    }
    if (gateRef.current) {
      tl.to(
        gateRef.current,
        { opacity: 0, duration: 0.55, ease: "power2.out" },
        0.45,
      );
    }
  };

  if (hidden) return null;

  return (
    <div
      ref={gateRef}
      role="region"
      aria-label="Portfolio Introduction"
      className="fixed inset-0 z-50 flex h-[100dvh] w-full flex-col justify-between overflow-hidden bg-[radial-gradient(circle_at_50%_45%,var(--bg-primary)_0%,var(--bg-secondary)_88%)] select-none"
      style={{ perspective: "1000px" }}
    >
      {/* Animated film grain */}
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none absolute inset-0"
      />

      {/* Architectural Hairline Crosshairs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 z-10 h-px -translate-y-1/2 bg-[var(--ink-primary)]/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 z-10 w-px -translate-x-1/2 bg-[var(--ink-primary)]/15"
      />

      {/* Top Editorial Stamp */}
      <div className="relative z-30 flex items-center justify-between px-6 pt-6 font-mono text-[11px] uppercase tracking-[0.26em] text-[var(--ink-primary)]/85 md:px-12">
        <span>SUBHAM VERMA</span>
        <span>PORTFOLIO &apos;26</span>
      </div>

      {/* Giant Oversized Geometric Monogram ("SV") in Warm Bone */}
      <div
        ref={monogramRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center will-change-transform"
        style={{ transformStyle: "preserve-3d" }}
      >
        <span className="font-display text-[76vw] leading-[0.72] tracking-[-0.05em] text-[var(--ink-primary)] opacity-90 sm:text-[60vw] md:text-[46vw]">
          SV
        </span>
      </div>

      {/* Interactive Micro-Labels */}
      <div
        ref={metaLayerRef}
        className="pointer-events-none relative z-30 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-6 will-change-transform md:px-12"
      >
        <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
          <div className="space-y-1.5 rounded-full bg-black/25 px-4 py-2 backdrop-blur-sm md:bg-transparent md:px-0 md:py-0 md:backdrop-blur-none">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--accent)]">
              00 {"//"} DISCIPLINE
            </p>
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-[var(--ink-primary)]">
              FULL STACK &amp; AI DEVELOPER
            </p>
          </div>

          <div className="space-y-1.5 rounded-full bg-black/25 px-4 py-2 backdrop-blur-sm md:bg-transparent md:px-0 md:py-0 md:text-right md:backdrop-blur-none">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--accent)]">
              12.9716° N / 77.5946° E
            </p>
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-[var(--ink-primary)]">
              NEXT.JS • MERN • GEMINI AI
            </p>
          </div>
        </div>
      </div>

      {/* Centered Bottom CTA: ——— ENTER ——— */}
      <div className="relative z-30 flex items-center justify-center pb-10 pt-2 md:pb-12">
        <button
          ref={ctaRef}
          type="button"
          onClick={handleEnterClick}
          className="group inline-flex cursor-pointer items-center gap-4 px-6 py-3 font-display text-2xl tracking-[0.24em] text-[var(--accent)] transition-transform duration-300 hover:scale-105 focus:outline-none md:text-3xl"
        >
          <span className="block h-[2px] w-10 bg-[var(--accent)] transition-all duration-300 group-hover:w-20" />
          <span>ENTER</span>
          <span className="block h-[2px] w-10 bg-[var(--accent)] transition-all duration-300 group-hover:w-20" />
        </button>
      </div>
    </div>
  );
}
