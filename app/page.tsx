import { HeroSection } from "@/components/home/hero-section";
import { AdvantagesSection } from "@/components/home/advantages-section";
import { CardStackingSection } from "@/components/home/card-stacking-section";
import { ValuesSection } from "@/components/home/values-section";
import { ServicesSection } from "@/components/home/services-section";
import { FaqSection } from "@/components/home/faq-section";
import { CTASection } from "@/components/home/cta-section";
import { Footer } from "@/components/home/footer";
import { Navbar } from "@/components/navbar";
import { SmoothScroll } from "@/components/home/smooth-scroll";

export default function Home() {
  return (
    <SmoothScroll>
      <main className="min-h-screen bg-white font-sans text-navy antialiased selection:bg-brand/25">
        <Navbar />
        <HeroSection />
        <AdvantagesSection />
        <CardStackingSection />
        <ValuesSection />
        <ServicesSection />
        <FaqSection />
        <CTASection />
        <Footer />
      </main>
    </SmoothScroll>
  );
}
