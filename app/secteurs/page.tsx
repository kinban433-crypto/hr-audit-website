import type { Metadata } from "next";
import IndustriesPage from "@/components/pages/IndustriesPage";

export const metadata: Metadata = {
  title: "Secteurs d'intervention — HR AUDIT, Casablanca",
  description: "Industrie, services, IT, immobilier, commerce international, santé, énergie, hôtellerie.",
};

export default function Page() {
  return <IndustriesPage />;
}
