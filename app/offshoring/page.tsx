import type { Metadata } from "next";
import OffshoringPage from "@/components/pages/OffshoringPage";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  title: "Offshoring — HR AUDIT, Casablanca",
  description:
    "Externalisation de fonctions finance et back-office à Casablanca pour entreprises et cabinets étrangers.",
  alternates: { canonical: canonical("/offshoring") },
  openGraph: { url: canonical("/offshoring"), images: [canonical("/opengraph-image")] },
};

export default function Page() {
  return (
    <>
      <h1 className="sr-only">Offshoring et externalisation finance — HR AUDIT</h1>
      <OffshoringPage />
    </>
  );
}
