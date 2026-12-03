import type { Metadata } from "next";
import InsightsPage from "@/components/pages/InsightsPage";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  title: "Perspectives — HR AUDIT, Casablanca",
  description:
    "Analyses sur le droit des sociétés, la fiscalité, l'audit et l'offshoring au Maroc.",
  alternates: { canonical: canonical("/perspectives") },
  openGraph: { url: canonical("/perspectives"), images: [canonical("/opengraph-image")] },
};

export default function Page() {
  return (
    <>
      <h1 className="sr-only">Perspectives et veille — HR AUDIT</h1>
      <InsightsPage />
    </>
  );
}
