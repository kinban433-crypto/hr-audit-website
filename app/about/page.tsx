import type { Metadata } from "next";
import AboutPage from "@/components/pages/AboutPage";

export const metadata: Metadata = {
  title: "Le cabinet — HR AUDIT, Casablanca",
  description:
    "Cabinet indépendant à Casablanca depuis 2017 : expertise comptable, audit, fiscalité, juridique et offshoring pour PME et investisseurs étrangers.",
};

export default function Page() {
  return <AboutPage />;
}
