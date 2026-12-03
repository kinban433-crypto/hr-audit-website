import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  title: "Politique de confidentialité — HR AUDIT, Casablanca",
  description:
    "Protection des données personnelles : loi marocaine n° 09-08, CNDP et RGPD. Responsable du traitement : HR AUDIT SARL AU, Casablanca.",
  alternates: { canonical: canonical("/confidentialite") },
  openGraph: { url: canonical("/confidentialite"), images: [canonical("/opengraph-image")] },
};

export default function Page() {
  return <LegalPage kind="privacy" />;
}
