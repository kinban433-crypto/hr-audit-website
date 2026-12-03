import type { Metadata } from "next";
import AboutPage from "@/components/pages/AboutPage";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  title: "Le cabinet — HR AUDIT, Casablanca",
  description:
    "Cabinet indépendant à Casablanca depuis 2017 : expertise comptable, audit, fiscalité, juridique et offshoring pour PME et investisseurs étrangers.",
  alternates: { canonical: canonical("/about") },
  openGraph: { url: canonical("/about"), images: [canonical("/opengraph-image")] },
};

export default function Page() {
  return <AboutPage />;
}
