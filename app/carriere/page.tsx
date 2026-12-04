import type { Metadata } from "next";
import PageH1 from "@/components/PageH1";
import CareersPage from "@/components/pages/CareersPage";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  title: "Carrières — HR AUDIT, Casablanca",
  description: "Envoyez-nous votre CV. Nous examinons attentivement chaque candidature reçue.",
  alternates: { canonical: canonical("/carriere") },
  openGraph: { url: canonical("/carriere"), images: [canonical("/opengraph-image")] },
};

export default function Page() {
  return (
    <>
      <PageH1 fr="Carrières — Envoyez-nous votre CV" en="Careers — Send us your CV" visible className="mt-5 max-w-[720px] text-[2rem] font-semibold leading-[1.12] tracking-tight text-navy sm:text-[2.5rem]" />
      <CareersPage />
    </>
  );
}
