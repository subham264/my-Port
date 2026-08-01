import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import Work from "@/components/work";
import Skills from "@/components/skills";
import About from "@/components/about";
import Contact from "@/components/contact";

export default function Home() {
  return (
    <main className="bg-black text-white">
      <Navbar />
      <Hero />
      <Work />
      <Skills />
      <About />
      <Contact />
    </main>
  );
}
