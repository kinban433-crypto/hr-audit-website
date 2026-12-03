import type { Metadata } from "next";
import FaqPage from "@/components/pages/FaqPage";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ — HR AUDIT, Casablanca",
  description:
    "Création de société au Maroc, capital, investissement étranger, commissariat aux comptes.",
  alternates: { canonical: canonical("/faq") },
  openGraph: { url: canonical("/faq"), images: [canonical("/opengraph-image")] },
};

export default function Page() {
  return (
    <>
      <h1 className="sr-only">Questions fréquentes — HR AUDIT</h1>
      <FaqPage />
    </>
  );
}
