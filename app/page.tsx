import HeroSection from "./components/HeroSection";
import TechGrid from "./components/TechGrid";
import SkillsAccordion from "./components/SkillsAccordion";
import QuoteBlock from "./components/QuoteBlock";
import ExperienceAccordion from "./components/ExperienceAccordion";

export default function Home() {
  return (
    <>
      <HeroSection />
      <TechGrid />
      <SkillsAccordion />
      <QuoteBlock />
      <ExperienceAccordion />
    </>
  );
}
