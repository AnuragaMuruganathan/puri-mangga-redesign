import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond } from "next/font/google";
import { Header } from "@/components/Header";
import "./globals.css";

const brandFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-brand",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#fffef9",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://puri-mangga.de"),
  title: {
    default: "Puri Mangga Sea View Resort & Spa | Lovina, Bali",
    template: "%s | Puri Mangga",
  },
  description: "Familiengeführtes Resort mit sieben Bungalows, Infinity Pool, Spa und Yoga oberhalb von Lovina im Norden Balis.",
  icons: { icon: "/images/logo.webp" },
  openGraph: {
    title: "Puri Mangga Sea View Resort & Spa",
    description: "Ihr Aufenthalt oberhalb von Lovina – mit Meerblick, Spa, Yoga und balinesischer Gastfreundschaft.",
    images: [{ url: "/images/pool.webp", width: 1080, height: 720, alt: "Puri Mangga Infinity Pool" }],
    locale: "de_DE",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" className={brandFont.variable}>
      <body>
        <a href="#main-content" className="skip-link">Zum Hauptinhalt springen</a>
        <Header />
        {children}
      </body>
    </html>
  );
}
