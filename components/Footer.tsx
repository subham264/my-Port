"use client";

import { ArrowUpRight, Mail, Send } from "lucide-react";
import { useState } from "react";
import { GitHubIcon } from "./icons";

export default function Footer() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    company: "",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        setStatus({
          type: "success",
          text: "Message delivered. I'll reply within 24 hours.",
        });
        setForm({ name: "", email: "", subject: "", message: "", company: "" });
      } else {
        setStatus({
          type: "error",
          text:
            typeof data.error === "string"
              ? data.error
              : "Failed to send message.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        text: "Network error. Please email subhamverma5478@gmail.com directly.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer
      id="about"
      className="relative overflow-hidden bg-[var(--obsidian)] pt-28 text-[var(--ink-primary)]"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Asymmetric Bio + Contact Form */}
        <div className="grid gap-14 pb-24 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.26em] text-[var(--accent)]">
                CHAPTER 04 {"//"} ABOUT &amp; CONTACT
              </p>

              <h2 className="mt-4 font-display text-5xl uppercase leading-[0.9] md:text-6xl">
                SUBHAM VERMA.
                <span className="block text-[var(--bg-primary)]">
                  BENGALURU, IN.
                </span>
              </h2>

              <p className="mt-6 text-base leading-relaxed text-[var(--ink-primary)]/80 md:text-lg">
                Full Stack &amp; AI Developer trained across the complete MERN
                stack and Next.js ecosystem. From freelance healthcare sites to
                Gemini AI study tools and social platforms, I build products
                that feel effortless and perform under real traffic.
              </p>

              <div className="mt-8 grid grid-cols-3 gap-4 border-y border-[var(--border-subtle)] py-6">
                <div>
                  <div className="font-display text-4xl text-[var(--accent)]">
                    04+
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-[var(--ink-primary)]/60">
                    LIVE APPS
                  </div>
                </div>
                <div>
                  <div className="font-display text-4xl text-[var(--ink-primary)]">
                    MERN
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-[var(--ink-primary)]/60">
                    CORE STACK
                  </div>
                </div>
                <div>
                  <div className="font-display text-4xl text-[var(--ink-primary)]">
                    24H
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-[var(--ink-primary)]/60">
                    RESPONSE
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="/subham-resume2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-[var(--ink-primary)] px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[var(--obsidian)] transition-transform duration-300 hover:scale-105"
              >
                <span>View CV</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="https://github.com/subham264"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] px-5 py-3.5 font-mono text-xs uppercase tracking-[0.15em] text-[var(--ink-primary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <GitHubIcon className="h-4 w-4" />
                GITHUB
              </a>

              <a
                href="https://www.linkedin.com/in/subham-verma-1ab914211"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] px-5 py-3.5 font-mono text-xs uppercase tracking-[0.15em] text-[var(--ink-primary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                LINKEDIN
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Inline Contact Form */}
          <div
            id="contact"
            className="rounded-3xl border border-[var(--border-subtle)] bg-white/[0.03] p-7 md:p-9 lg:col-span-7"
          >
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--ink-primary)]/65">
              START A PROJECT OR ROLE CONVERSATION
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="hidden" aria-hidden="true">
                <label htmlFor="f-company">Company</label>
                <input
                  id="f-company"
                  name="company"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.company}
                  onChange={(e) =>
                    setForm({ ...form, company: e.target.value })
                  }
                />
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="f-name"
                    className="mb-2 block font-mono text-xs uppercase tracking-wider text-[var(--ink-primary)]/70"
                  >
                    Your Name
                  </label>
                  <input
                    id="f-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Alex Morgan"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-black/50 px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none transition focus:border-[var(--accent)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="f-email"
                    className="mb-2 block font-mono text-xs uppercase tracking-wider text-[var(--ink-primary)]/70"
                  >
                    Email Address
                  </label>
                  <input
                    id="f-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-black/50 px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none transition focus:border-[var(--accent)]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="f-subject"
                  className="mb-2 block font-mono text-xs uppercase tracking-wider text-[var(--ink-primary)]/70"
                >
                  Subject
                </label>
                <input
                  id="f-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) =>
                    setForm({ ...form, subject: e.target.value })
                  }
                  placeholder="Freelance build / Full-stack role"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-black/50 px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none transition focus:border-[var(--accent)]"
                />
              </div>

              <div>
                <label
                  htmlFor="f-message"
                  className="mb-2 block font-mono text-xs uppercase tracking-wider text-[var(--ink-primary)]/70"
                >
                  Message
                </label>
                <textarea
                  id="f-message"
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Tell me about your product, timeline, or idea..."
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-black/50 px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none transition focus:border-[var(--accent)]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--accent)] px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-ink)] transition-transform duration-300 hover:scale-105 disabled:opacity-60"
                >
                  {loading ? "SENDING..." : "SEND MESSAGE"}
                  <Send className="h-3.5 w-3.5" />
                </button>

                {status && (
                  <span
                    role="status"
                    className={`font-mono text-xs ${
                      status.type === "success"
                        ? "text-emerald-300"
                        : "text-rose-300"
                    }`}
                  >
                    {status.text}
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Oversized Full-Width Footer CTA */}
        <a
          href="mailto:subhamverma5478@gmail.com"
          className="group block border-t border-[var(--border-subtle)] py-14 transition-colors hover:border-[var(--accent)]"
        >
          <div className="flex items-end justify-between gap-6">
            <h2 className="font-display text-[10vw] uppercase leading-[0.88] tracking-[-0.02em] text-[var(--ink-primary)] transition-colors duration-300 group-hover:text-[var(--accent)] md:text-[6.8vw]">
              LET&apos;S BUILD SOMETHING UNFORGETTABLE
            </h2>

            <ArrowUpRight className="h-12 w-12 shrink-0 text-[var(--accent)] opacity-70 transition-all duration-300 group-hover:translate-x-2 group-hover:-translate-y-2 group-hover:opacity-100 md:h-20 md:w-20" />
          </div>
        </a>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-[var(--border-subtle)] py-8 font-mono text-xs uppercase tracking-[0.18em] text-[var(--ink-primary)]/60 sm:flex-row">
          <span>© {new Date().getFullYear()} SUBHAM VERMA</span>

          <div className="flex items-center gap-6">
            <a
              href="https://github.com/subham264"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-[var(--accent)]"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              GITHUB
            </a>
            <a
              href="https://www.linkedin.com/in/subham-verma-1ab914211"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-[var(--accent)]"
            >
              LINKEDIN
            </a>
            <a
              href="mailto:subhamverma5478@gmail.com"
              className="inline-flex items-center gap-1.5 transition hover:text-[var(--accent)]"
            >
              <Mail className="h-3.5 w-3.5" />
              EMAIL
            </a>
            <a href="#hero" className="transition hover:text-[var(--accent)]">
              BACK TO TOP ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
