import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  title: "Politique des cookies — HR AUDIT, Casablanca",
  description:
    "Cookies strictement nécessaires, de mesure d'audience et fonctionnels : gérez vos préférences sur www.hrauditconseil.com.",
  alternates: { canonical: canonical("/cookies") },
  openGraph: { url: canonical("/cookies"), images: [canonical("/opengraph-image")] },
};

export default function Page() {
  return <LegalPage kind="cookies" />;
}
