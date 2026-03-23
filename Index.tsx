import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import PortfolioSection from "@/components/PortfolioSection";
import MansionsSection from "@/components/MansionsSection";
import PlanejadosSection from "@/components/PlanejadosSection";
import NauticoSection from "@/components/NauticoSection";
import ArchitectsSection from "@/components/ArchitectsSection";
import ProcessSection from "@/components/ProcessSection";
import StorySection from "@/components/StorySection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Navigation />
      <HeroSection />
      <PortfolioSection />
      <MansionsSection />
      <PlanejadosSection />
      <NauticoSection />
      <ArchitectsSection />
      <ProcessSection />
      <StorySection />
      <ContactSection />
      <Footer />
    </>
  );
};

export default Index;
