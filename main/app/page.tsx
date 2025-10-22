import { BenefitsSection } from "@/components/BenefitsSection";
import { ContactManagerSection } from "@/components/ContactManagerSection";
import { EnrichmentSection } from "@/components/EnrichmentSection";
import { FinalCTA } from "@/components/FinalCTA";
import HeroSection from "@/components/hero-section";
import { SimpleHeader } from "@/components/SimpleHeader";
import { SimpleHero } from "@/components/SimpleHero";
import { TeamCollaborationSection } from "@/components/TeamCollaborationSection";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";

export default function Home() {
  return (
    <main className="min-h-screen">
      <div className="relative">
        <SimpleHeader />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100 via-purple-50 to-white" />
        <HeroSection />
        {/* <SimpleHero /> */}
      </div>
      <BenefitsSection />
      <ContactManagerSection />
      <EnrichmentSection />
      <TeamCollaborationSection />
      <TestimonialsCarousel />
      <FinalCTA />
    </main>
  );
}
