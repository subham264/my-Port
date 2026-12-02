"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger);

interface ProjectItem {
  number: string;
  title: string;
  category: string;
  year: string;
  description: string;
  highlights: string[];
  image: string;
  tech: string[];
  link: string;
}

const PROJECTS: ProjectItem[] = [
  {
    number: "01",
    title: "MAMTA SEELA ACUPRESSURE",
    category: "FREELANCE • HEALTHCARE WEB",
    year: "2026",
    description:
      "Calm, high-trust wellness website engineered for a real clinic with responsive editorial flow, direct WhatsApp booking integration, and semantic SEO structure.",
    highlights: [
      "Direct WhatsApp booking & consultation funnel for clinic patients",
      "Clean mobile-first architecture delivered in collaboration with client",
      "SEO-structured pages deployed cleanly to Render",
    ],
    image: "/work-acupressure.png",
    tech: ["Next.js", "Tailwind CSS", "Responsive", "SEO", "WhatsApp"],
    link: "https://mamta-seela-acupressure-wellness.onrender.com/",
  },
  {
    number: "02",
    title: "LEARN WITH AI",
    category: "AI PRODUCT • GEMINI PLATFORM",
    year: "2026",
    description:
      "AI-powered learning studio generating exam notes, structured revision decks, diagrams, and summaries using Gemini AI with persistent MongoDB user history.",
    highlights: [
      "Gemini API pipeline for structured study notes, summaries & diagrams",
      "Authenticated user workspace with saved history in MongoDB",
      "Fast responsive reading & revision experience",
    ],
    image: "/work-ai.png",
    tech: ["Next.js", "Gemini AI", "MongoDB", "Render"],
    link: "https://learnwith-aiclient-q61v.onrender.com",
  },
  {
    number: "03",
    title: "SOCIAL MEDIA APP",
    category: "FULL STACK • MERN ARCHITECTURE",
    year: "2025",
    description:
      "End-to-end social platform built on the MERN stack featuring JWT authentication, user profiles, media posts, likes, comments, and follow/unfollow graphs.",
    highlights: [
      "Protected JWT auth flow with user profiles & social connections",
      "Real-time feed updates, likes, and threaded post comments",
      "Modular Express + MongoDB REST API deployed to Render",
    ],
    image: "/work-social.png",
    tech: ["React", "Node.js", "Express", "JWT", "MongoDB"],
    link: "https://social-3rx1.onrender.com",
  },
  {
    number: "04",
    title: "CUT THEORY",
    category: "EDITORIAL E-COMMERCE • STREETWEAR",
    year: "2026",
    description:
      "Minimalist fashion and streetwear brand experience built around the ethos 'Wear Your Own Narrative' — combining warm bone editorial typography, responsive lookbooks, and Vercel edge delivery.",
    highlights: [
      "Editorial streetwear storefront with Archivo Black & DM Mono type hierarchy",
      "Warm bone (#F2F0ED) aesthetic with crisp red-cut brand accents",
      "Fast React + Vite SPA deployed seamlessly on Vercel",
    ],
    image: "/work-cut-theory-live.jpg",
    tech: ["React", "Vite", "Tailwind CSS", "Editorial UI", "Vercel"],
    link: "https://cut-theory-kappa.vercel.app/",
  },
];

export default function WorkChapter() {
  const sectionRef = useRef<HTMLElement>(null);
  const cursorPillRef = useRef<HTMLDivElement>(null);

  const [cursorVisible, setCursorVisible] = useState(false);
  const [activeCase, setActiveCase] = useState<ProjectItem | null>(null);

  // GSAP scroll-scrubbed parallax image scale within overflow-hidden mask
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const masks = gsap.utils.toArray<HTMLElement>(".editorial-img-inner");
      masks.forEach((imgEl) => {
        gsap.fromTo(
          imgEl,
          { scale: 1.06, yPercent: -3 },
          {
            scale: 1,
            yPercent: 3,
            ease: "none",
            scrollTrigger: {
              trigger: imgEl.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  // Floating "VIEW CASE ↗" cursor pill on desktop
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const pill = cursorPillRef.current;
    if (!pill) return;

    const xTo = gsap.quickTo(pill, "x", { duration: 0.25, ease: "power3.out" });
    const yTo = gsap.quickTo(pill, "y", { duration: 0.25, ease: "power3.out" });

    const move = (e: PointerEvent) => {
      xTo(e.clientX + 18);
      yTo(e.clientY + 18);
    };

    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  // Close case study modal on Escape
  useEffect(() => {
    if (!activeCase) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveCase(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeCase]);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative overflow-hidden bg-[var(--obsidian)] py-28 text-[var(--ink-primary)] md:py-36"
    >
      {/* Floating Magnetic "VIEW CASE ↗" Cursor Pill */}
      <div
        ref={cursorPillRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-50 hidden rounded-full bg-[var(--accent)] px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--accent-ink)] shadow-2xl transition-opacity duration-200 md:block ${
          cursorVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        VIEW CASE ↗
      </div>

      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-20 flex flex-col justify-between gap-6 border-b border-[var(--border-subtle)] pb-10 md:mb-28 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-[var(--accent)]">
              CHAPTER 02 {"//"} SELECTED WORK
            </p>
            <h2 className="mt-3 font-display text-6xl uppercase leading-[0.88] tracking-[-0.02em] sm:text-7xl md:text-8xl">
              FEATURED{" "}
              <span className="text-[var(--bg-primary)]">CASE STUDIES</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[var(--ink-primary)]/70 md:text-base">
            Production web applications, freelance client launches, and
            full-stack AI builds engineered for clarity and speed.
          </p>
        </div>

        {/* Large Editorial Showcases */}
        <div className="space-y-28 md:space-y-40">
          {PROJECTS.map((project, index) => {
            const reversed = index % 2 === 1;
            return (
              <article
                key={project.title}
                className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
              >
                {/* Masked Parallax Image Frame */}
                <div
                  className={`lg:col-span-7 ${
                    reversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setActiveCase(project)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveCase(project);
                      }
                    }}
                    onMouseEnter={() => {
                      if (!window.matchMedia("(pointer: coarse)").matches) {
                        setCursorVisible(true);
                      }
                    }}
                    onMouseLeave={() => setCursorVisible(false)}
                    aria-label={`Open case study for ${project.title}`}
                    className="rgb-hover-frame group relative cursor-pointer overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                  >
                    <div className="editorial-img-inner relative aspect-[16/10] w-full will-change-transform">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  </div>
                </div>

                {/* Editorial Details Column */}
                <div
                  className={`lg:col-span-5 ${
                    reversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="font-display text-5xl text-[var(--accent)] md:text-6xl">
                      {project.number}
                    </span>
                    <div className="h-px flex-1 bg-[var(--border-subtle)]" />
                    <span className="font-mono text-xs tracking-[0.2em] text-[var(--ink-primary)]/60">
                      {project.year}
                    </span>
                  </div>

                  <p className="mt-5 font-mono text-xs uppercase tracking-[0.22em] text-[var(--ink-primary)]/65">
                    {project.category}
                  </p>

                  <h3 className="mt-2 font-display text-4xl uppercase leading-[0.94] tracking-tight text-[var(--ink-primary)] md:text-5xl">
                    {project.title}
                  </h3>

                  <p className="mt-5 text-base leading-relaxed text-[var(--ink-primary)]/75">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-[var(--border-subtle)] px-3.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--ink-primary)]/85"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.15em] text-[var(--accent-ink)] transition-transform duration-300 hover:scale-105"
                    >
                      LIVE SITE
                      <ArrowUpRight className="h-4 w-4" />
                    </a>

                    <button
                      type="button"
                      onClick={() => setActiveCase(project)}
                      className="cursor-pointer rounded-full border border-[var(--ink-primary)]/30 px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.15em] text-[var(--ink-primary)] transition hover:border-[var(--ink-primary)] hover:bg-[var(--ink-primary)] hover:text-[var(--obsidian)]"
                    >
                      CASE STUDY
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Opaque Editorial Case Study Modal */}
      {activeCase && (
        <div
          onClick={() => setActiveCase(null)}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4 backdrop-blur-lg"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="editorial-case-title"
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/20 bg-[#0d0d10] p-6 text-[var(--ink-primary)] shadow-2xl md:p-8"
          >
            <button
              type="button"
              aria-label="Close case study"
              onClick={() => setActiveCase(null)}
              className="absolute right-5 top-5 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition hover:bg-white/15"
            >
              <X className="h-5 w-5" />
            </button>

            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
              {activeCase.number} {"//"} {activeCase.category}
            </p>
            <h3
              id="editorial-case-title"
              className="mt-2 font-display text-4xl uppercase leading-none text-white"
            >
              {activeCase.title}
            </h3>

            <div className="relative mt-5 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/15">
              <Image
                src={activeCase.image}
                alt={activeCase.title}
                fill
                sizes="(max-width: 768px) 100vw, 640px"
                className="object-cover"
              />
            </div>

            <p className="mt-5 text-sm leading-relaxed text-zinc-300 md:text-base">
              {activeCase.description}
            </p>

            <ul className="mt-5 space-y-2 border-t border-white/10 pt-5">
              {activeCase.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-zinc-300"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-7 flex justify-end">
              <a
                href={activeCase.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.15em] text-[var(--accent-ink)]"
              >
                LAUNCH PROJECT
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
