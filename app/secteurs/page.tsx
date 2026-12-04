import type { Metadata } from "next";
import PageH1 from "@/components/PageH1";
import IndustriesPage from "@/components/pages/IndustriesPage";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  title: "Secteurs d'intervention — HR AUDIT, Casablanca",
  description:
    "Industrie, services, IT, immobilier, commerce international, santé, énergie, hôtellerie.",
  alternates: { canonical: canonical("/secteurs") },
  openGraph: { url: canonical("/secteurs"), images: [canonical("/opengraph-image")] },
};

export default function Page() {
  return (
    <>
      <PageH1 fr="Secteurs d'intervention — HR AUDIT" en="Industries we serve — HR AUDIT" visible className="mt-5 max-w-[720px] text-[2rem] font-semibold leading-[1.12] tracking-tight text-navy sm:text-[2.5rem]" />
      <IndustriesPage />
    </>
  );
}
