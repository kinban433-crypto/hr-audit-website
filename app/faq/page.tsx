import type { Metadata } from "next";
import FaqPage from "@/components/pages/FaqPage";

export const metadata: Metadata = {
  title: "FAQ — HR AUDIT, Casablanca",
  description: "Création de société au Maroc, capital, investissement étranger, commissariat aux comptes.",
};

export default function Page() {
  return <FaqPage />;
}
