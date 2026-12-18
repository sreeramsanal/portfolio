import { Navbar } from "@/components/Navbar";
import { AboutSection } from "@/sections/AboutSection";
import { AILabSection } from "@/sections/AILabSection";
import { ContactSection } from "@/sections/ContactSection";
import { EducationSection } from "@/sections/EducationSection";
import { ExperienceSection } from "@/sections/ExperienceSection";
import { HeroSection } from "@/sections/HeroSection";
import { ProjectsSection } from "@/sections/ProjectsSection";
import { SkillsSection } from "@/sections/SkillsSection";
import { TalentFitSection } from "@/sections/TalentFitSection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <TalentFitSection />
        <ProjectsSection />
        <AILabSection />
        <SkillsSection />
        <EducationSection />
      </main>
      <ContactSection />
    </>
  );
}
