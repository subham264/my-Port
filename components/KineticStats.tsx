"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const CAPABILITIES = [
  {
    code: "01",
    title: "FULL STACK SYSTEMS",
    stack: "Next.js • React • Node.js • Express • MongoDB",
  },
  {
    code: "02",
    title: "MOTION & UI/UX",
    stack: "GSAP • Lenis • Three.js • Tailwind CSS",
  },
  {
    code: "03",
    title: "GEMINI AI INTEGRATIONS",
    stack: "Gemini API • Prompt Systems • AI SaaS Products",
  },
];

export default function KineticStats() {
  const sectionRef = useRef<HTMLElement>(null);
  const rowLeftRef = useRef<HTMLDivElement>(null);
  const rowRightRef = useRef<HTMLDivElement>(null);

  // Two oversized opposite-scrolling GSAP ScrollTrigger typographic rows
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (rowLeftRef.current) {
        gsap.fromTo(
          rowLeftRef.current,
          { xPercent: 8 },
          {
            xPercent: -20,
            ease: "none",
            scrollTrigger: {
              trigger: rowLeftRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      }

      if (rowRightRef.current) {
        gsap.fromTo(
          rowRightRef.current,
          { xPercent: -20 },
          {
            xPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: rowRightRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="capabilities"
      ref={sectionRef}
      className="relative overflow-hidden bg-[var(--ink-primary)] py-24 text-[var(--obsidian)] md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <p className="font-mono text-xs uppercase tracking-[0.26em] text-[var(--bg-primary)]">
          CHAPTER 03 {"//"} CAPABILITIES &amp; IMPACT
        </p>
      </div>

      {/* Oversized Opposite-Scrolling Typographic Rows */}
      <div className="mt-10 space-y-3 overflow-hidden py-4">
        <div
          ref={rowLeftRef}
          className="whitespace-nowrap font-display text-[13vw] uppercase leading-[0.88] tracking-[-0.02em] will-change-transform md:text-[8.5vw]"
        >
          FULL STACK SYSTEMS / NEXT.JS &amp; MERN •{" "}
          <span className="text-[var(--bg-primary)]">PRODUCTION GRADE</span> •
        </div>

        <div
          ref={rowRightRef}
          className="whitespace-nowrap font-display text-[13vw] uppercase leading-[0.88] tracking-[-0.02em] will-change-transform md:text-[8.5vw]"
        >
          GEMINI AI INTEGRATIONS / 60FPS WEBGL MOTION •{" "}
          <span className="underline decoration-[var(--bg-primary)] decoration-4 underline-offset-8">
            EDITORIAL UI
          </span>{" "}
          •
        </div>
      </div>

      {/* Capabilities Breakdown */}
      <div className="mx-auto mt-14 grid max-w-[1440px] gap-6 px-6 md:grid-cols-3 md:px-12">
        {CAPABILITIES.map((cap) => (
          <div
            key={cap.code}
            className="rounded-2xl border border-black/15 bg-black/[0.04] p-6 transition hover:border-black/40"
          >
            <span className="font-mono text-xs font-bold tracking-[0.2em] text-[var(--bg-primary)]">
              /{cap.code}
            </span>
            <h3 className="mt-3 font-display text-3xl uppercase leading-none">
              {cap.title}
            </h3>
            <p className="mt-3 font-mono text-xs leading-relaxed text-black/70">
              {cap.stack}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
