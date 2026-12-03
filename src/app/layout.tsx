import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { publicAsset } from "@/lib/public-asset";

const siteOrigin = process.env.PAGES_SITE_ORIGIN;

export const metadata: Metadata = {
  ...(siteOrigin && { metadataBase: new URL(siteOrigin) }),
  title: {
    default: "Museo del Desierto — ATOQ",
    template: "%s | Museo del Desierto"
  },
  description:
    "Una exposición digital de ATOQ sobre el desierto de Atacama, su vida, sus rutas y su comunidad.",
  openGraph: {
    title: "Museo del Desierto — una exposición digital de ATOQ",
    description:
      "Una galería sobre el desierto, la vida que lo habita, y las personas que caminan para contemplarlo.",
    images: [publicAsset("/placeholders/og.svg")],
    locale: "es_CL",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>
        {children}
        <Footer />
      </body>
    </html>
  );
}
