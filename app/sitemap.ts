import type { MetadataRoute } from "next";
import { canonical } from "@/lib/site";
import { serviceSlugs } from "@/lib/servicesDetail";

const staticRoutes = [
  "/",
  "/about",
  "/services",
  "/creation",
  "/offshoring",
  "/secteurs",
  "/perspectives",
  "/carriere",
  "/faq",
  "/contact",
  "/mentions-legales",
  "/confidentialite",
  "/cookies",
  "/avis-emails",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    ...staticRoutes.map((route) => ({
      url: canonical(route),
      lastModified,
      changeFrequency: route === "/" ? ("weekly" as const) : ("monthly" as const),
      priority: route === "/" ? 1 : route === "/services" ? 0.9 : 0.7,
    })),
    ...serviceSlugs.map((slug) => ({
      url: canonical(`/services/${slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
