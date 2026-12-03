import type { Metadata } from "next";
import ContactPage from "@/components/pages/ContactPage";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & demande de devis — HR AUDIT, Casablanca",
  description:
    "Lotissement Mandarona, Rue 25, N° 34, Aïn Chock, 20470 Casablanca. Tél. 05 22 00 00 00 — info@hrauditconseil.com.",
  alternates: { canonical: canonical("/contact") },
  openGraph: { url: canonical("/contact"), images: [canonical("/opengraph-image")] },
};

export default function Page() {
  return (
    <>
      <h1 className="sr-only">Contact et demande de devis — HR AUDIT</h1>
      <ContactPage />
    </>
  );
}
