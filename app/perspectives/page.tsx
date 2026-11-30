import type { Metadata } from "next";
import InsightsPage from "@/components/pages/InsightsPage";

export const metadata: Metadata = {
  title: "Perspectives — HR AUDIT, Casablanca",
  description: "Analyses sur le droit des sociétés, la fiscalité, l'audit et l'offshoring au Maroc.",
};

export default function Page() {
  return <InsightsPage />;
}
