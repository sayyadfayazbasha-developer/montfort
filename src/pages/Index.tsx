import CloudBackground from "@/components/CloudBackground";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import WhatWeDoSection from "@/components/WhatWeDoSection";
import GlobalPresenceSection from "@/components/GlobalPresenceSection";
import SustainabilitySection from "@/components/SustainabilitySection";
import CSRSection from "@/components/CSRSection";
import SiteFooter from "@/components/SiteFooter";

const Index = () => {
  return (
    <>
      <CloudBackground />
      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <WhatWeDoSection />
        <GlobalPresenceSection />
        <SustainabilitySection />
        <CSRSection />
        <SiteFooter />
      </main>
    </>
  );
};

export default Index;
