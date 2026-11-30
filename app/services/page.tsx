import type { Metadata } from "next";
import ServicesPage from "@/components/pages/ServicesPage";

export const metadata: Metadata = {
  title: "Services — HR AUDIT, Casablanca",
  description: "Audit, expertise comptable, fiscalité, création d'entreprise, paie et offshoring par HR AUDIT à Casablanca.",
};

export default function Page() {
  return <ServicesPage />;
}
