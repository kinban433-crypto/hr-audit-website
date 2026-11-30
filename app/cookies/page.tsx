import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Politique des cookies — HR AUDIT, Casablanca",
  description:
    "Cookies strictement nécessaires, de mesure d'audience et fonctionnels : gérez vos préférences sur www.hrauditconseil.com.",
};

export default function Page() {
  return <LegalPage kind="cookies" />;
}
