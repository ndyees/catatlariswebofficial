import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/layout/footer";
import { MotionProvider } from "@/components/shared/motion-provider";
import { BRAND, getSiteUrl } from "@/config/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

export const viewport: Viewport = {
  themeColor: "#542A18",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "Catat Laris - Aplikasi Kasir & Pembukuan Gratis untuk UMKM",
    template: "%s | Catat Laris",
  },
  description: BRAND.longDescription,
  applicationName: BRAND.name,
  keywords: [
    "Catat Laris",
    "aplikasi kasir gratis",
    "POS UMKM kuliner",
    "pembukuan usaha offline",
    "aplikasi kasir Windows",
    "aplikasi kasir Android",
    "kalkulator laba UMKM",
    "rekap keuangan warung",
  ],
  authors: [{ name: "Catat Laris" }],
  creator: "Catat Laris",
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: BRAND.name,
    title: "Catat Laris | Aplikasi Kasir & Pembukuan Gratis untuk UMKM Kuliner",
    description: BRAND.longDescription,
    images: [
      {
        url: "/images/logo.png",
        width: 1024,
        height: 1024,
        alt: "Logo Catat Laris",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Catat Laris — Aplikasi Kasir & Pembukuan Gratis untuk UMKM Kuliner",
    description: BRAND.shortDescription,
    images: ["/images/logo.png"],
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
    <html
      lang="id"
      className={`${inter.variable} ${plusJakartaSans.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-[#FFFCF7] text-[#32190E] antialiased selection:bg-[#FFF0D8] selection:text-[#542A18]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-[#542A18] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-[#FFFCF7]"
        >
          Lewati ke konten utama
        </a>
        <MotionProvider>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
