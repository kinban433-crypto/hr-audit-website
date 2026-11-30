import type { Metadata } from "next";
import CareersPage from "@/components/pages/CareersPage";

export const metadata: Metadata = {
  title: "Carrières — HR AUDIT, Casablanca",
  description: "Envoyez-nous votre CV. Nous examinons attentivement chaque candidature reçue.",
};

export default function Page() {
  return <CareersPage />;
}
