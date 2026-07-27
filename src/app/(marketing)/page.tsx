import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StickyMobileCTA } from "@/components/layout/StickyMobileCTA";
import { FloatingContactButtons } from "@/components/ui/FloatingContactButtons";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrustBar } from "@/components/sections/TrustBar";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { FleetSection } from "@/components/sections/FleetSection";
import { InteractiveQuoteSection } from "@/components/sections/InteractiveQuoteSection";
import { TrustDetailsSection } from "@/components/sections/TrustDetailsSection";
import { RatesTableSection } from "@/components/sections/RatesTableSection";
import { DestinationsSection } from "@/components/sections/DestinationsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ReservationFormSection } from "@/components/sections/ReservationFormSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { Reveal } from "@/components/ui/Reveal";

export default function MarketingPage() {
  return (
    <>
      <JsonLd />
      <Header />
      <main className="flex-grow">
        {/* El hero está sobre el pliegue: se muestra sin reveal para no retrasar el LCP. */}
        <HeroSection />
        <Reveal><TrustBar /></Reveal>
        {/* Services y Destinations animan sus tarjetas en cascada internamente. */}
        <ServicesSection />
        <Reveal><FleetSection /></Reveal>
        <Reveal><InteractiveQuoteSection /></Reveal>
        <Reveal><TrustDetailsSection /></Reveal>
        <Reveal><RatesTableSection /></Reveal>
        <DestinationsSection />
        <Reveal><TestimonialsSection /></Reveal>
        <Reveal><ReservationFormSection /></Reveal>
        <Reveal><FAQSection /></Reveal>
      </main>
      <Footer />
      <FloatingContactButtons />
      <StickyMobileCTA />
    </>
  );
}
