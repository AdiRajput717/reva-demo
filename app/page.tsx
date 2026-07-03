import type { Metadata } from "next";
import Navbar from "@/components/ui/Navbar";
import CustomCursor from "@/components/ui/CustomCursor";
import HeroSection from "@/components/chapters/HeroSection";
import PhilosophySection from "@/components/chapters/PhilosophySection";
import SpacesSection from "@/components/chapters/SpacesSection";
import CuratedSection from "@/components/chapters/CuratedSection";
import ProcessSection from "@/components/chapters/ProcessSection";
import RevealSection from "@/components/chapters/RevealSection";
import TestimonialsSection from "@/components/chapters/TestimonialsSection";
import InstagramSection from "@/components/chapters/InstagramSection";
import ContactSection from "@/components/chapters/ContactSection";
import Footer from "@/components/chapters/Footer";

export const metadata: Metadata = {
  title: "Revaa Interior | Designing Homes Around Your Life",
  description:
    "Revaa Interior crafts bespoke living spaces that feel like home — warm, purposeful, and timeless. From modular kitchens to complete home transformations.",
};

export default function Home() {
  return (
    <>
      <CustomCursor />
      <Navbar />

      <main id="main-content">
        {/* Chapter I — Arrival */}
        <HeroSection />

        {/* Chapter II — Philosophy */}
        <PhilosophySection />

        {/* Chapter III — Designed Around You (Horizontal Scroll) */}
        <SpacesSection />

        {/* Chapter IV — Curated Spaces */}
        <CuratedSection />

        {/* Chapter V — Our Process */}
        <ProcessSection />

        {/* Chapter VI — The Reveal */}
        <RevealSection />

        {/* Chapter VII — Client Stories */}
        <TestimonialsSection />

        {/* Chapter VIII — Follow Our Journey */}
        <InstagramSection />

        {/* Chapter IX — Let's Design Your Story */}
        <ContactSection />
      </main>

      {/* Footer — Magazine Ending */}
      <Footer />
    </>
  );
}
