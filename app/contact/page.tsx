import type { Metadata } from "next";
import ContactPage from "@/components/pages/ContactPage";

export const metadata: Metadata = {
  title: "Contact — HR AUDIT, Casablanca",
  description: "Lotissement Mandarona, Rue 25, N° 34, Aïn Chock, 20470 Casablanca. Tél. 06 65 05 36 29.",
};

export default function Page() {
  return <ContactPage />;
}
