"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    number: "01",
    title: "Mamta Seela Acupressure",
    type: "Freelance • Healthcare Website",
    description:
      "Designed and developed a calm, trustworthy wellness website for a real client with responsive layout, WhatsApp integration, and SEO-focused structure.",
    image: "/work-acupressure.png",
    tech: ["Next.js", "Tailwind", "Responsive", "SEO", "WhatsApp"],
    link: "https://mamta-seela-acupressure-wellness.onrender.com/",
  },
  {
    number: "02",
    title: "Learn With AI",
    type: "AI Product",
    description:
      "AI-powered platform for generating exam notes, revision material, diagrams, and summaries using Gemini integration.",
    image: "/work-ai.png",
    tech: ["Next.js", "Gemini", "MongoDB", "Render"],
    link: "https://learnwith-aiclient-q61v.onrender.com",
  },
  {
    number: "03",
    title: "Social Media App",
    type: "Full Stack Application",
    description:
      "Complete social platform with authentication, posts, likes, comments, and a scalable MERN backend.",
    image: "/work-social.png",
    tech: ["React", "Node.js", "JWT", "MongoDB"],
    link: "https://social-3rx1.onrender.com",
  },
];

export default function Work() {
  return (
    <section id="work" className="relative overflow-hidden bg-black py-32">
      {/* Background glow */}
      <div className="absolute left-1/2 top-20 h-96 w-96 -translate-x-1/2 rounded-full bg-red-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24 text-center"
        >
          <div className="mb-4 flex items-center justify-center gap-3 text-sm text-red-300">
            <span className="h-2 w-2 rounded-full bg-red-500" />
            Featured Work
          </div>

          <h2 className="text-4xl font-black uppercase tracking-tight md:text-6xl">
            My
            <span className="block bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
              Journey
            </span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-white/10 lg:block" />

          <div className="space-y-28">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-120px" }}
                transition={{ duration: 0.7 }}
                className="relative"
              >
                {/* Timeline dot */}
                <div className="absolute left-1/2 top-8 hidden h-4 w-4 -translate-x-1/2 rounded-full bg-red-500 shadow-[0_0_20px_rgba(239,68,68,0.8)] lg:block" />

                <div
                  className={`grid gap-10 lg:grid-cols-2 ${
                    index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  {/* Image */}
                  <div className="group relative">
                    <div className="absolute -inset-4 rounded-[32px] bg-red-500/10 blur-2xl transition duration-500 group-hover:bg-red-500/20" />

                    <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-xl">
                      <Image
                        src={project.image}
                        alt={project.title}
                        width={1200}
                        height={900}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex flex-col justify-center">
                    <div className="mb-6 flex items-center gap-4">
                      <span className="text-5xl font-black text-white/10">
                        {project.number}
                      </span>
                      <div className="h-px flex-1 bg-white/10" />
                    </div>

                    <p className="mb-3 text-sm uppercase tracking-[0.2em] text-red-300">
                      {project.type}
                    </p>

                    <h3 className="text-3xl font-black leading-tight text-white md:text-4xl">
                      {project.title}
                    </h3>

                    <p className="mt-6 text-lg leading-relaxed text-zinc-400">
                      {project.description}
                    </p>

                    {/* Tech tags */}
                    <div className="mt-8 flex flex-wrap gap-3">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-red-500/20 bg-red-500/10 px-4 py-2 text-sm text-red-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Button */}
                    <div className="mt-10">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-red-600 to-red-500 px-6 py-3 font-semibold text-white shadow-lg shadow-red-500/25 transition hover:scale-[1.02]"
                      >
                        View Project
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
