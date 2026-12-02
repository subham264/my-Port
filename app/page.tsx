"use client";

import { useEffect, useState } from "react";
import Footer from "@/components/Footer";
import HeroChapter from "@/components/HeroChapter";
import IntroGate from "@/components/IntroGate";
import KineticStats from "@/components/KineticStats";
import Navbar from "@/components/Navbar";
import SmoothScroll from "@/components/SmoothScroll";
import WebGLCanvas from "@/components/WebGLCanvas";
import WorkChapter from "@/components/WorkChapter";

export default function Home() {
  const [entered, setEntered] = useState(false);
  const [theme, setTheme] = useState<"cobalt" | "crimson">("cobalt");

  useEffect(() => {
    if (theme === "crimson") {
      document.documentElement.setAttribute("data-theme", "crimson");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "cobalt" ? "crimson" : "cobalt"));
  };

  return (
    <SmoothScroll locked={!entered}>
      <WebGLCanvas entered={entered} theme={theme} />
      <IntroGate onEnter={() => setEntered(true)} />
      <Navbar visible={entered} theme={theme} onToggleTheme={toggleTheme} />

      <main className="relative bg-[var(--obsidian)]">
        <HeroChapter entered={entered} />
        <WorkChapter />
        <KineticStats />
        <Footer />
      </main>
    </SmoothScroll>
  );
}
