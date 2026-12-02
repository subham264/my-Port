"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

interface NavbarProps {
  visible: boolean;
  theme: "cobalt" | "crimson";
  onToggleTheme: () => void;
}

const navLinks = [
  { label: "WORK", href: "#work" },
  { label: "CAPABILITIES", href: "#capabilities" },
  { label: "ABOUT", href: "#about" },
];

export default function Navbar({
  visible,
  theme,
  onToggleTheme,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-30 px-4 pt-4 transition-all duration-700 md:px-8 ${
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-6 opacity-0"
      }`}
    >
      <div
        className={`mx-auto flex max-w-[1440px] items-center justify-between rounded-full px-5 py-3 transition-all duration-300 md:px-7 ${
          scrolled
            ? "border border-white/15 bg-[var(--obsidian)]/85 shadow-2xl backdrop-blur-xl"
            : "border border-transparent bg-transparent"
        }`}
      >
        {/* Left Brand */}
        <a
          href="#hero"
          className="font-display text-2xl tracking-[0.06em] text-[var(--ink-primary)] md:text-3xl"
        >
          SUBHAM
        </a>

        {/* Center Minimal Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-10 md:flex"
        >
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="font-mono text-xs font-semibold tracking-[0.2em] text-[var(--ink-primary)]/85 transition hover:text-[var(--accent)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls: Theme Toggle + Magnetic Let's Talk */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle Cobalt or Crimson editorial theme"
            className="hidden cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-black/35 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ink-primary)] backdrop-blur-md transition hover:border-[var(--accent)] sm:inline-flex"
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{
                backgroundColor: theme === "cobalt" ? "#F2FF00" : "#FF2A4B",
              }}
            />
            {theme === "cobalt" ? "COBALT" : "CRIMSON"}
          </button>

          <a
            href="#contact"
            className="group inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-ink)] transition-transform duration-300 hover:scale-105"
          >
            <span>LET&apos;S TALK</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white backdrop-blur-md md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-[1440px] rounded-2xl border border-white/15 bg-[var(--obsidian)]/95 p-5 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between border-b border-white/10 pb-3 font-display text-2xl tracking-wider text-[var(--ink-primary)]"
              >
                {item.label}
                <ArrowUpRight className="h-5 w-5 text-[var(--accent)]" />
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                onToggleTheme();
                setMobileOpen(false);
              }}
              className="mt-1 inline-flex items-center justify-between rounded-xl border border-white/15 px-4 py-3 font-mono text-xs uppercase tracking-[0.2em] text-[var(--ink-primary)]"
            >
              <span>Theme: {theme}</span>
              <span className="text-[var(--accent)]">SWITCH</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
