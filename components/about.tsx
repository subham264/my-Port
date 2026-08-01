"use client";

import { motion } from "motion/react";
import { Code2, Briefcase, Sparkles, Rocket } from "lucide-react";

const highlights = [
  {
    icon: Briefcase,
    title: "Freelance Experience",
    text: "Delivered production-ready websites for real clients with responsive UI and deployment.",
  },
  {
    icon: Code2,
    title: "Full Stack Development",
    text: "Building modern applications with Next.js, React, Node.js, MongoDB and REST APIs.",
  },
  {
    icon: Sparkles,
    title: "AI Integration",
    text: "Creating AI-powered features using Gemini and other generative AI services.",
  },
  {
    icon: Rocket,
    title: "Performance Focus",
    text: "Optimized for speed, clean architecture, responsive design and smooth user experience.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-28">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-950 to-black" />

      {/* Glow */}
      <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-red-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <div className="mb-4 flex items-center justify-center gap-3 text-sm text-red-300">
            <span className="h-2 w-2 rounded-full bg-red-500" />
            The Story
          </div>

          <h2 className="text-4xl font-black uppercase tracking-tight md:text-6xl">
            About
            <span className="block bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
              Me
            </span>
          </h2>
        </motion.div>

        {/* Main content */}
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
              <p className="text-lg leading-relaxed text-zinc-300">
                I’m{" "}
                <span className="font-semibold text-white">Subham Verma</span>,
                a Full Stack & AI Developer passionate about building products
                that are both visually striking and technically solid.
              </p>

              <p className="mt-6 text-lg leading-relaxed text-zinc-400">
                I started my journey with the MERN stack and quickly moved into
                creating real-world applications, freelance client projects, and
                AI-powered platforms. My focus is on turning ideas into fast,
                scalable and user-friendly digital experiences.
              </p>

              <p className="mt-6 text-lg leading-relaxed text-zinc-400">
                I enjoy working on modern interfaces, backend architecture,
                authentication systems, deployment pipelines and AI integrations
                that solve practical problems.
              </p>

              {/* Stats */}
              <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  ["1+", "Years Learning"],
                  ["3+", "Live Projects"],
                  ["1+", "Freelance Clients"],
                  ["100%", "Passion"],
                ].map(([value, label]) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-white/10 bg-black/30 p-4 text-center"
                  >
                    <div className="text-2xl font-black text-red-400">
                      {value}
                    </div>
                    <div className="mt-1 text-sm text-zinc-400">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right cards */}
          <div className="grid gap-5">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08, duration: 0.5 }}
                  whileHover={{ y: -4 }}
                  className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
                >
                  <div className="absolute -inset-px rounded-[28px] bg-gradient-to-br from-red-500/0 via-red-500/10 to-red-500/0 opacity-0 transition duration-500 group-hover:opacity-100" />

                  <div className="relative flex gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-red-500/20 bg-red-500/10 text-red-400">
                      <Icon className="h-7 w-7" />
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 leading-relaxed text-zinc-400">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
