import Hero from "@/components/Hero";
import FirmIntro from "@/components/FirmIntro";
import ServiceHighlights from "@/components/ServiceHighlights";
import ServicesPillars from "@/components/ServicesPillars";
import ServicesMatrix from "@/components/ServicesMatrix";
import CompanyFormation from "@/components/CompanyFormation";
import Offshoring from "@/components/Offshoring";
import Differentiators from "@/components/Differentiators";
import Industries from "@/components/Industries";
import Insights from "@/components/Insights";
import Careers from "@/components/Careers";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FirmIntro />
      <ServiceHighlights />
      <ServicesPillars />
      <ServicesMatrix />
      <CompanyFormation />
      <Offshoring />
      <Differentiators />
      <Industries />
      <Insights />
      <Careers />
      <FAQ />
      <Contact />
    </>
  );
}
