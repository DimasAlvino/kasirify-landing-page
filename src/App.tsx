import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { GiantTextBand } from "@/components/GiantTextBand";
import { StoryScroller } from "@/components/StoryScroller";
import { FeaturesBento } from "@/components/FeaturesBento";
import { PricingSection } from "@/components/PricingSection";
import { HowItWorks } from "@/components/HowItWorks";
import { FinalCtaFooter } from "@/components/FinalCtaFooter";
import { ActionModal } from "@/components/ActionModal";

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"free" | "lifetime">("free");

  const openModal = (mode: "free" | "lifetime") => {
    setModalMode(mode);
    setModalOpen(true);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#EBF0FF] text-[#111827] relative">
      <Navbar onOpenModal={openModal} />

      <main>
        <HeroSection onOpenModal={openModal} />
        <GiantTextBand />
        <StoryScroller />
        <FeaturesBento />
        <PricingSection onOpenModal={openModal} />
        <HowItWorks />
      </main>

      <FinalCtaFooter onOpenModal={openModal} />

      <ActionModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        mode={modalMode}
        onModeChange={setModalMode}
      />
    </div>
  );
}

export default App;
