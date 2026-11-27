import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Showreel } from "@/components/sections/Showreel";
import { NcrLocationsSection } from "@/components/sections/NcrLocationsSection";
import { ScaleAndDedication } from "@/components/sections/ScaleAndDedication";
import { Process } from "@/components/sections/Process";
import { ClientLogoStrip } from "@/components/sections/ClientLogoStrip";
import { Testimonials } from "@/components/sections/Testimonials";
import { Team } from "@/components/sections/Team";
import { FaqSection } from "@/components/sections/FaqSection";
import { Careers } from "@/components/sections/Careers";
import { Contact } from "@/components/sections/Contact";
import { JsonLd, buildFaqSchema } from "@/components/seo/JsonLd";
import { HOME_FAQS } from "@/lib/seo-data";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#09090b] text-[#fafafa] overflow-x-hidden">
      <JsonLd data={buildFaqSchema(HOME_FAQS)} />
      <Hero />
      <Services />
      <Showreel />
      <NcrLocationsSection />
      <ScaleAndDedication />
      <Process />
      <Testimonials />
      <ClientLogoStrip />
      <Team />
      <FaqSection items={HOME_FAQS} />
      <Careers />
      <Contact />
    </main>
  );
}
