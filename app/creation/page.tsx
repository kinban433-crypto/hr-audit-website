import type { Metadata } from "next";
import CreationPage from "@/components/pages/CreationPage";

export const metadata: Metadata = {
  title: "Création d'entreprise au Maroc — HR AUDIT, Casablanca",
  description: "SARL, SARL AU, SAS/SASU, SA : constitution clé en main en 5 à 10 jours à Casablanca par HR AUDIT.",
};

export default function Page() {
  return <CreationPage />;
}
