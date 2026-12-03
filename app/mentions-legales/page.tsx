import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mentions légales — HR AUDIT, Casablanca",
  description:
    "HR AUDIT SARL AU, RC 375243, IF 20773043, ICE 001907040000042. Siège social : Lotissement Mandarona, Rue 25, N° 34, Aïn Chock, 20470 Casablanca.",
  alternates: { canonical: canonical("/mentions-legales") },
  openGraph: { url: canonical("/mentions-legales"), images: [canonical("/opengraph-image")] },
};

export default function Page() {
  return <LegalPage kind="notices" />;
}
