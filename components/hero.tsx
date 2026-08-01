"use client";

import { motion } from "motion/react";
import { ArrowRight, Download } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/demon-bg.png')" }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Red glow */}
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(239,68,68,0.18),transparent_35%)]"
        style={{ animation: "moonGlow 6s ease-in-out infinite" }}
      />

      {/* Floating embers */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(25)].map((_, i) => (
          <span
            key={i}
            className="absolute block rounded-full bg-red-500/80"
            style={{
              width: `${(i % 5) + 2}px`,
              height: `${(i % 5) + 2}px`,
              left: `${(i * 17) % 100}%`,
              top: `${(i * 13) % 100}%`,
              animation: `float ${8 + (i % 10)}s linear infinite`,
              animationDelay: `${i * 0.2}s`,
              filter: "blur(0.5px)",
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-6">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 flex items-center gap-3 text-sm text-zinc-300"
          >
            <span className="h-2 w-2 rounded-full bg-red-500" />
            Focus. Build. Deliver.
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-5xl font-black uppercase leading-none tracking-tight md:text-7xl"
          >
            <span className="block text-white">Full Stack &</span>
            <span className="mt-2 block bg-gradient-to-r from-red-300 via-red-500 to-red-700 bg-clip-text text-transparent">
              AI Developer
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-8 max-w-xl text-lg leading-relaxed text-zinc-300"
          >
            I build modern web applications with clean UI, powerful backend
            architecture and AI integrations that turn ideas into real-world
            products.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-red-600 to-red-500 px-6 py-3 font-semibold text-white shadow-lg shadow-red-500/25 transition hover:scale-[1.02]"
            >
              View My Work
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="/Subham-Verma-Resume.pdf"
              download="Subham-Verma-Resume.pdf"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/10 px-6 py-3 font-semibold text-white backdrop-blur-md transition hover:bg-white/15"
            >
              Download CV
              <Download className="h-4 w-4" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="mt-12 flex flex-wrap gap-3"
          >
            {["Next.js", "React", "Node.js", "MongoDB", "AI"].map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-red-500/20 bg-red-500/10 px-4 py-2 text-sm text-red-200 backdrop-blur-sm"
              >
                {tech}
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black to-transparent" />
    </section>
  );
}
