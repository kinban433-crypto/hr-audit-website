import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetailPage from "@/components/pages/ServiceDetailPage";
import { getService, serviceSlugs } from "@/lib/servicesDetail";
import { canonical } from "@/lib/site";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return serviceSlugs.map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const service = getService("fr", params.slug);
  if (!service) return { title: "Service — HR AUDIT, Casablanca" };
  const url = canonical(`/services/${params.slug}`);
  return {
    title: `${service.title} — HR AUDIT, Casablanca`,
    description: service.subtitle,
    alternates: { canonical: url },
    openGraph: { url, images: [canonical("/opengraph-image")] },
  };
}

export default function Page({ params }: { params: Params }) {
  if (!serviceSlugs.includes(params.slug)) notFound();
  return <ServiceDetailPage slug={params.slug} />;
}
