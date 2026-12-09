import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/ui/SmoothScroll";
import Preloader from "@/components/ui/Preloader";


const geist = Geist({ subsets: ["latin", "latin-ext"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin", "latin-ext"], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://koshaljoshi.com"), // Placeholder canonical URL
  title: "Koshal Joshi | Websites for local businesses",
  description: "Fast, modern websites that help local businesses grow, plus AI tools and custom web apps. Built solo from Jaipur.",
  openGraph: {
    title: "Koshal Joshi | Websites for local businesses",
    description: "Fast, modern websites that help local businesses grow, plus AI tools and custom web apps. Built solo from Jaipur.",
    url: "https://koshaljoshi.com",
    siteName: "Koshal Joshi",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Koshal Joshi | Websites for local businesses",
    description: "Fast, modern websites that help local businesses grow, plus AI tools and custom web apps. Built solo from Jaipur.",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geist.variable} ${geistMono.variable} font-sans antialiased bg-paper text-ink`}
      >
        <Preloader />
        <div aria-hidden className="film-grain" />

        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
