"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

interface HeroChapterProps {
  entered: boolean;
}

const MARQUEE_ITEMS = [
  "FULL STACK",
  "UI/UX DESIGN",
  "AI INTEGRATION",
  "NEXT.JS & MERN",
  "WEBGL & MOTION",
];

const HERO_INDEX = [
  { code: "01", label: "SYSTEMS", detail: "NEXT.JS • REACT • NODE.JS" },
  { code: "02", label: "INTELLIGENCE", detail: "GEMINI AI • WORKFLOWS" },
  { code: "03", label: "MOTION", detail: "GSAP • LENIS • THREE.JS" },
];

export default function HeroChapter({ entered }: HeroChapterProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);
  const foregroundRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const accentColRef = useRef<HTMLDivElement>(null);
  const marqueeTrackRef = useRef<HTMLDivElement>(null);

  // SplitType masked reveal on enter
  useEffect(() => {
    const headline = headlineRef.current;
    if (!headline || !entered) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const split = new SplitType(headline, { types: "lines,words" });

    if (split.lines) {
      split.lines.forEach((line) => {
        line.classList.add("split-line-mask");
      });
    }

    if (!prefersReduced && split.words) {
      gsap.fromTo(
        split.words,
        { yPercent: 115, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.045,
          ease: "power4.out",
          delay: 0.25,
        },
      );
    }

    return () => {
      split.revert();
    };
  }, [entered]);

  // GSAP ScrollTrigger multi-plane parallax & velocity-reactive marquee
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // 0.3x horizontal drift on SUBHAM VERMA watermark
      if (watermarkRef.current) {
        gsap.to(watermarkRef.current, {
          xPercent: -22,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // 1x foreground headline subtle depth fade on scroll
      if (foregroundRef.current) {
        gsap.to(foregroundRef.current, {
          opacity: 0.25,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "center top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // 1.25x upward lift on architectural micro-index
      if (accentColRef.current) {
        gsap.to(accentColRef.current, {
          yPercent: -24,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // Bottom horizontal velocity-reactive marquee
      if (marqueeTrackRef.current) {
        const marqueeAnim = gsap.to(marqueeTrackRef.current, {
          xPercent: -50,
          repeat: -1,
          duration: 20,
          ease: "none",
        });

        ScrollTrigger.create({
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const vel = Math.abs(self.getVelocity());
            const boost = Math.min(vel / 350, 3.5);
            const skew = gsap.utils.clamp(-8, 8, self.getVelocity() / 220);

            gsap.to(marqueeAnim, {
              timeScale: 1 + boost,
              duration: 0.3,
              overwrite: "auto",
            });
            gsap.to(marqueeTrackRef.current, {
              skewX: skew,
              duration: 0.25,
              overwrite: "auto",
            });
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100dvh] flex-col justify-between overflow-hidden bg-[radial-gradient(circle_at_70%_38%,var(--bg-primary)_0%,var(--bg-secondary)_88%)] pt-28"
    >
      {/* Architectural Hairline Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-[8%] hidden w-px bg-[var(--ink-primary)]/10 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-[8%] hidden w-px bg-[var(--ink-primary)]/10 lg:block"
      />

      {/* 0.3x Horizontal Parallax Watermark */}
      <div
        ref={watermarkRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/2 z-0 -translate-y-1/2 whitespace-nowrap font-display text-[34vw] leading-none tracking-[-0.04em] text-[var(--ink-primary)]/[0.07] will-change-transform md:text-[24vw]"
      >
        SUBHAM VERMA &nbsp; SUBHAM VERMA
      </div>

      {/* Main Asymmetric Editorial Grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 items-center gap-12 px-6 py-10 md:grid-cols-12 md:px-12">
        {/* Foreground Typography & CTAs (1x normal scroll) */}
        <div ref={foregroundRef} className="md:col-span-8 will-change-transform">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[var(--ink-primary)]/25 bg-black/25 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--ink-primary)] backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
            CHAPTER 01 {"//"} FULL STACK &amp; AI DEVELOPER
          </div>

          <h1
            ref={headlineRef}
            className="font-display text-[13vw] uppercase leading-[0.87] tracking-[-0.025em] text-[var(--ink-primary)] sm:text-[10vw] lg:text-[7.2vw]"
          >
            WEBSITES THAT BRING{" "}
            <span className="text-[var(--accent)]">MOTION &amp; PURPOSE.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-[var(--ink-primary)]/90 md:text-lg">
            I&apos;m <strong className="text-white">Subham Verma</strong> —
            crafting modern web products with clean editorial UI, scalable
            backend systems, and Gemini AI integrations.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-ink)] shadow-[0_14px_30px_rgba(0,0,0,0.3)] transition-transform duration-300 hover:scale-105"
            >
              <span>EXPLORE WORK</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href="/subham-resume2026.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-[var(--ink-primary)]/40 bg-black/20 px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[var(--ink-primary)] backdrop-blur-sm transition hover:border-[var(--ink-primary)] hover:bg-[var(--ink-primary)] hover:text-[var(--obsidian)]"
            >
              <span>VIEW CV</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* 1.25x Upward Lift Architectural Index */}
        <div
          ref={accentColRef}
          className="flex flex-col justify-end gap-5 border-t border-[var(--ink-primary)]/20 pt-8 will-change-transform md:col-span-4 md:border-l md:border-t-0 md:pl-10 md:pt-0"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[var(--accent)]">
            ENGINEERING INDEX {"//"} 2026
          </p>

          <div className="space-y-5">
            {HERO_INDEX.map((item) => (
              <div
                key={item.code}
                className="border-b border-[var(--ink-primary)]/15 pb-4 last:border-b-0"
              >
                <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.2em] text-[var(--ink-primary)]/70">
                  <span>/{item.code}</span>
                  <span>{item.label}</span>
                </div>
                <p className="mt-1.5 font-display text-2xl uppercase tracking-wide text-[var(--ink-primary)]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--ink-primary)]/75">
            BASED IN BENGALURU • AVAILABLE WORLDWIDE
          </div>
        </div>
      </div>

      {/* Bottom Velocity-Reactive Marquee Strip */}
      <div className="relative z-20 w-full overflow-hidden border-y border-[var(--ink-primary)]/20 bg-[var(--obsidian)] py-4">
        <div
          ref={marqueeTrackRef}
          className="flex w-max items-center whitespace-nowrap will-change-transform"
        >
          {[0, 1, 2, 3].map((dup) => (
            <div key={dup} className="flex items-center">
              {MARQUEE_ITEMS.map((item) => (
                <span
                  key={`${dup}-${item}`}
                  className="mx-6 inline-flex items-center gap-6 font-display text-2xl uppercase tracking-[0.06em] text-[var(--ink-primary)] md:text-3xl"
                >
                  <span>{item}</span>
                  <span className="text-[var(--accent)]">•</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
