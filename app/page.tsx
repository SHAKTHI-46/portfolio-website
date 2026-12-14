import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SEOCaseStudySection } from "@/components/SEOCaseStudySection";
import { WhyWorkWithMeSection } from "@/components/WhyWorkWithMeSection";
import { ProcessSection } from "@/components/ProcessSection";
import { TechStackSection } from "@/components/TechStackSection";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <SEOCaseStudySection />
      <WhyWorkWithMeSection />
      <ProcessSection />
      <TechStackSection />
      <ContactSection />
    </>
  );
}
