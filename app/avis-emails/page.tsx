import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Avis de non-responsabilité des e-mails — HR AUDIT, Casablanca",
  description:
    "Confidentialité des correspondances, absence d'engagement contractuel non validé et intégrité numérique des pièces jointes.",
};

export default function Page() {
  return <LegalPage kind="emails" />;
}
