import type { Metadata } from "next";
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
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  title: "HR AUDIT — Audit, Expertise comptable, Fiscalité & Offshoring à Casablanca",
  description:
    "Cabinet indépendant d'audit, d'expertise comptable, de conseil fiscal, de création d'entreprise et d'offshoring à Aïn Chock, Casablanca. Depuis 2017 : RC 375243, IF 20773043, ICE 001907040000042.",
  alternates: { canonical: canonical("/") },
  openGraph: { url: canonical("/"), images: [canonical("/opengraph-image")] },
};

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
