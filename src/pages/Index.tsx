import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ClientLogos from "@/components/ClientLogos";
import AboutSection from "@/components/AboutSection";
import StatsSection from "@/components/StatsSection";
import ServicesSection from "@/components/ServicesSection";
import AppsSection from "@/components/AppsSection";
import ProcessSection from "@/components/ProcessSection";
import PortfolioSection from "@/components/PortfolioSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <ClientLogos />
        <AboutSection />
        <StatsSection />
        <ServicesSection />
        <AppsSection />
        <ProcessSection />
        <PortfolioSection />
        <TestimonialsSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
