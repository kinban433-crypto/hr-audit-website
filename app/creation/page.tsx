import type { Metadata } from "next";
import PageH1 from "@/components/PageH1";
import CreationPage from "@/components/pages/CreationPage";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  title: "Création d'entreprise au Maroc — HR AUDIT, Casablanca",
  description:
    "SARL, SARL AU, SAS/SASU, SA : constitution clé en main en 5 à 10 jours à Casablanca par HR AUDIT.",
  alternates: { canonical: canonical("/creation") },
  openGraph: { url: canonical("/creation"), images: [canonical("/opengraph-image")] },
};

export default function Page() {
  return (
    <>
      <PageH1 fr="Création d'entreprise au Maroc — HR AUDIT" en="Company formation in Morocco — HR AUDIT" visible className="mt-5 max-w-[820px] text-[2rem] font-semibold leading-[1.1] tracking-tight text-navy sm:text-[2.5rem]" />
      <CreationPage />
    </>
  );
}
