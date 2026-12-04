import type { Metadata } from "next";
import PageH1 from "@/components/PageH1";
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
      <PageH1 fr="Contact et demande de devis — HR AUDIT" en="Contact and quote request — HR AUDIT" />
      <ContactPage />
    </>
  );
}
