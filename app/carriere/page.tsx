import type { Metadata } from "next";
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
      <h1 className="sr-only">Carrières — Envoyez-nous votre CV</h1>
      <CareersPage />
    </>
  );
}
