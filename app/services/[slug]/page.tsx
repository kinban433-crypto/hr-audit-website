import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetailPage from "@/components/pages/ServiceDetailPage";
import { getService, serviceSlugs } from "@/lib/servicesDetail";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return serviceSlugs.map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const service = getService("fr", params.slug);
  if (!service) return { title: "Service — HR AUDIT, Casablanca" };
  return {
    title: `${service.title} — HR AUDIT, Casablanca`,
    description: service.subtitle,
  };
}

export default function Page({ params }: { params: Params }) {
  if (!serviceSlugs.includes(params.slug)) notFound();
  return <ServiceDetailPage slug={params.slug} />;
}
