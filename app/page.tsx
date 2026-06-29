import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Hero } from "@/components/hero";
import { Projects } from "@/components/projects";
import { TechStack } from "@/components/tech-stack";

export default function Home() {
  return (
    <main className="relative flex flex-col">
      <Hero />
      <About />
      <TechStack />
      <Experience />
      <Projects />
      <Contact />
    </main>
  );
}
