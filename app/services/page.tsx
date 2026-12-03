import type { Metadata } from "next";
import ServicesPage from "@/components/pages/ServicesPage";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services — HR AUDIT, Casablanca",
  description:
    "Audit, expertise comptable, fiscalité, création d'entreprise, paie et offshoring par HR AUDIT à Casablanca.",
  alternates: { canonical: canonical("/services") },
  openGraph: { url: canonical("/services"), images: [canonical("/opengraph-image")] },
};

export default function Page() {
  return (
    <>
      <h1 className="sr-only">Nos expertises — HR AUDIT, Casablanca</h1>
      <ServicesPage />
    </>
  );
}
