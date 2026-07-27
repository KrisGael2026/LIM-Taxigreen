import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { BRAND_CONFIG } from "@/config/brand";
import { LanguageProvider } from "@/context/LanguageContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${BRAND_CONFIG.name} | Taxi Aeropuerto Lima 24/7`,
  description: BRAND_CONFIG.tagline,
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  keywords: [
    "taxi aeropuerto lima",
    "traslado aeropuerto jorge chavez",
    "taxi miraflores aeropuerto",
    "taxi san isidro aeropuerto",
    "van aeropuerto lima",
    "taxi ejecutivo lima",
    "traslado privado aeropuerto",
  ],
  authors: [{ name: BRAND_CONFIG.name }],
  metadataBase: new URL("https://taxigreenlima.pe"),
  openGraph: {
    title: `${BRAND_CONFIG.name} | Traslados Privados Aeropuerto Jorge Chávez`,
    description: BRAND_CONFIG.shortDescription,
    url: "https://taxigreenlima.pe",
    siteName: BRAND_CONFIG.name,
    locale: "es_PE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND_CONFIG.name} | Taxi Aeropuerto 24/7`,
    description: BRAND_CONFIG.shortDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0b132b] text-slate-100 min-h-screen flex flex-col`}>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
