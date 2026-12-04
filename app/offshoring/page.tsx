import type { Metadata } from "next";
import PageH1 from "@/components/PageH1";
import OffshoringPage from "@/components/pages/OffshoringPage";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  title: "Offshoring — HR AUDIT, Casablanca",
  description:
    "Externalisation de fonctions finance et back-office à Casablanca pour entreprises et cabinets étrangers.",
  alternates: { canonical: canonical("/offshoring") },
  openGraph: { url: canonical("/offshoring"), images: [canonical("/opengraph-image")] },
};

export default function Page() {
  return (
    <>
      <PageH1 fr="Offshoring et externalisation finance — HR AUDIT" en="Offshoring and finance outsourcing — HR AUDIT" visible className="mt-5 max-w-[860px] text-[2rem] font-semibold leading-[1.12] tracking-tight text-white sm:text-[2.5rem]" />
      <OffshoringPage />
    </>
  );
}
