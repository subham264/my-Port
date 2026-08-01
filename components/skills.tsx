"use client";

import { motion } from "motion/react";
import {
  Code2,
  Database,
  Server,
  Sparkles,
  ShieldCheck,
  Rocket,
} from "lucide-react";

const skills = [
  {
    title: "Frontend",
    icon: Code2,
    level: "95%",
    tech: ["React", "Next.js", "Tailwind", "TypeScript"],
  },
  {
    title: "Backend",
    icon: Server,
    level: "90%",
    tech: ["Node.js", "Express", "REST APIs", "JWT"],
  },
  {
    title: "Database",
    icon: Database,
    level: "88%",
    tech: ["MongoDB", "Mongoose", "Firebase"],
  },
  {
    title: "AI Integration",
    icon: Sparkles,
    level: "85%",
    tech: ["Gemini", "AI APIs", "Image Generation"],
  },
  {
    title: "Authentication",
    icon: ShieldCheck,
    level: "92%",
    tech: ["JWT", "Firebase Auth", "Protected Routes"],
  },
  {
    title: "Deployment",
    icon: Rocket,
    level: "90%",
    tech: ["Render", "Vercel", "GitHub", "CI/CD"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden py-28">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-950 to-black" />

      {/* Floating embers */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <span
            key={i}
            className="absolute h-1 w-1 rounded-full bg-red-500/70"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${Math.random() * 8 + 6}s linear infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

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
            Technical Arsenal
          </div>

          <h2 className="text-4xl font-black uppercase tracking-tight md:text-6xl">
            My
            <span className="block bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
              Skills
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-400">
            Technologies I use to build modern, scalable and AI-powered web
            applications.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {skills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <motion.div
                key={skill.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                whileHover={{ y: -8 }}
                className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
              >
                {/* Glow */}
                <div className="absolute -inset-px rounded-[28px] bg-gradient-to-br from-red-500/0 via-red-500/10 to-red-500/0 opacity-0 transition duration-500 group-hover:opacity-100" />

                <div className="relative">
                  {/* Icon */}
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-red-500/20 bg-red-500/10 text-red-400">
                    <Icon className="h-7 w-7" />
                  </div>

                  {/* Title */}
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-white">
                      {skill.title}
                    </h3>
                    <span className="text-sm font-semibold text-red-300">
                      {skill.level}
                    </span>
                  </div>

                  {/* Progress */}
                  <div className="mb-6 h-2 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: skill.level }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + index * 0.08, duration: 0.8 }}
                      className="h-full rounded-full bg-gradient-to-r from-red-500 to-red-400"
                    />
                  </div>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-2">
                    {skill.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs text-zinc-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
