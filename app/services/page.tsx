import type { Metadata } from "next";
import PageH1 from "@/components/PageH1";
import ServicesPage from "@/components/pages/ServicesPage";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services · HR AUDIT, Casablanca",
  description:
    "Audit, expertise comptable, fiscalité, création d'entreprise, paie et offshoring par HR AUDIT à Casablanca.",
  alternates: { canonical: canonical("/services") },
  openGraph: { url: canonical("/services"), images: [canonical("/opengraph-image")] },
};

export default function Page() {
  return (
    <>
      <PageH1 fr="Nos expertises · HR AUDIT, Casablanca" en="Our services · HR AUDIT, Casablanca" visible className="heading-corporate mt-5 max-w-[720px]" />
      <ServicesPage />
    </>
  );
}
