import Navigation from "@/components/ui/Navigation";
import Cursor from "@/components/ui/Cursor";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import Projects from "@/components/sections/Projects";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-paper">
      <Cursor />
      <Navigation />
      <Hero />
      <Marquee />
      <Projects />
      <Services />
      <Process />
      <Contact />
    </main>
  );
}
