import PortfolioShell from "./components/PortfolioShell";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsCarousel from "./components/ProjectsCarousel";
import ContactSection from "./components/ContactSection";

export default function App() {
  return (
    <PortfolioShell>
      <AboutSection />
      <SkillsSection />
      <ProjectsCarousel />
      <ContactSection />
    </PortfolioShell>
  );
}
