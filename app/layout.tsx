import type { Metadata } from "next";
import "./globals.css";
import "./transitions.css";
import { LanguageProvider } from "@/components/LanguageProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsappFloat from "@/components/WhatsappFloat";
import CookieBanner from "@/components/CookieBanner";
import ScrollProgress from "@/components/ScrollProgress";

export const metadata: Metadata = {
  title: "HR AUDIT — Audit, Expertise comptable, Fiscalité & Offshoring à Casablanca",
  description:
    "Cabinet indépendant d'audit, d'expertise comptable, de conseil fiscal, de création d'entreprise et d'offshoring à Aïn Chock, Casablanca. Depuis 2017 : RC 375243, IF 20773043, ICE 001907040000042.",
  metadataBase: new URL("https://www.hrauditconseil.com"),
  openGraph: {
    title: "HR AUDIT — Audit, Fiscalité & Offshoring à Casablanca",
    description:
      "Cabinet indépendant à Aïn Chock, Casablanca : audit, expertise comptable, fiscalité, création d'entreprise et offshoring.",
    type: "website",
    locale: "fr_MA",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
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
