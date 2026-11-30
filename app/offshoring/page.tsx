import type { Metadata } from "next";
import OffshoringPage from "@/components/pages/OffshoringPage";

export const metadata: Metadata = {
  title: "Offshoring — HR AUDIT, Casablanca",
  description: "Externalisation de fonctions finance et back-office à Casablanca pour entreprises et cabinets étrangers.",
};

export default function Page() {
  return <OffshoringPage />;
}
