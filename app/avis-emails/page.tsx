import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  title: "Avis de non-responsabilité des e-mails — HR AUDIT, Casablanca",
  description:
    "Confidentialité des correspondances, absence d'engagement contractuel non validé et intégrité numérique des pièces jointes.",
  alternates: { canonical: canonical("/avis-emails") },
  openGraph: { url: canonical("/avis-emails"), images: [canonical("/opengraph-image")] },
};

export default function Page() {
  return <LegalPage kind="emails" />;
}
