import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./transitions.css";
import { LanguageProvider } from "@/components/LanguageProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsappFloat from "@/components/WhatsappFloat";
import CookieBanner from "@/components/CookieBanner";
import ScrollProgress from "@/components/ScrollProgress";
import { SITE_URL, canonical } from "@/lib/site";

export const metadata: Metadata = {
  title: "HR AUDIT — Audit, Expertise comptable, Fiscalité & Offshoring à Casablanca",
  description:
    "Cabinet indépendant d'audit, d'expertise comptable, de conseil fiscal, de création d'entreprise et d'offshoring à Aïn Chock, Casablanca. Depuis 2017 : RC 375243, IF 20773043, ICE 001907040000042.",
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: canonical("/") },
  robots: { index: true, follow: true },
  openGraph: {
    title: "HR AUDIT — Audit, Expertise comptable, Fiscalité & Offshoring à Casablanca",
    description:
      "Cabinet indépendant à Aïn Chock, Casablanca : audit, expertise comptable, fiscalité, création d'entreprise et offshoring.",
    url: canonical("/"),
    images: [canonical("/opengraph-image")],
    siteName: "HR AUDIT",
    type: "website",
    locale: "fr_MA",
  },
  twitter: {
    card: "summary_large_image",
    title: "HR AUDIT — Audit, Expertise comptable, Fiscalité & Offshoring à Casablanca",
    description:
      "Cabinet indépendant à Aïn Chock, Casablanca : audit, expertise comptable, fiscalité, création d'entreprise et offshoring.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#081C2D",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <LanguageProvider>
          <ScrollProgress />
          <Header />
          <main>{children}</main>
          <Footer />
          <WhatsappFloat />
          <CookieBanner />
        </LanguageProvider>
      </body>
    </html>
  );
}
