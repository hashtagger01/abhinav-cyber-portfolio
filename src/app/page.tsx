import { Navbar } from "@/sections/Navbar";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Skills } from "@/sections/Skills";
import { SelectedProjects } from "@/sections/SelectedProjects";
import { Projects } from "@/sections/Projects";
import { ResearchSection } from "@/sections/ResearchSection";
import { Journey } from "@/sections/Journey";
import { Building } from "@/sections/Building";
import { Certifications } from "@/sections/Certifications";
import { ResumeSection } from "@/sections/ResumeSection";
import { Contact } from "@/sections/Contact";
import { FaqSection } from "@/sections/FaqSection";
import { Footer } from "@/sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <SelectedProjects />
        <ResearchSection />
        <Projects />
        <Journey />
        <Building />
        <Certifications />
        <ResumeSection />
        <FaqSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
