/**
 * Single source of truth for absolute URLs used in SEO metadata.
 *
 * Default is the live Vercel production URL. Set NEXT_PUBLIC_SITE_URL (or
 * SITE_URL) to your custom domain, e.g. https://www.hrauditconseil.com,
 * and sitemap.xml, canonical tags and Open Graph URLs all update together.
 */
const configured =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.SITE_URL ||
  "https://hr-audit-website.vercel.app";

export const SITE_URL = configured.replace(/\/+$/, "");

export function canonical(path: string): string {
  if (!path || path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
