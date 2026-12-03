import type { Metadata } from "next";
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
      <h1 className="sr-only">Secteurs d'intervention — HR AUDIT</h1>
      <IndustriesPage />
    </>
  );
}
