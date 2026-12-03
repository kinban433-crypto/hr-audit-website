import type { Metadata } from "next";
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
      <h1 className="sr-only">Création d'entreprise au Maroc — HR AUDIT</h1>
      <CreationPage />
    </>
  );
}
