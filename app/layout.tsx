import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import { MotionProvider } from "@/components/motion";
import { site } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  applicationName: site.name,
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" data-scroll-behavior="smooth" className={`${inter.variable} ${manrope.variable}`}>
      <body>
        {/* Reveals start hidden; without JavaScript everything must still be readable. */}
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}main>section{content-visibility:visible!important}"}</style>
        </noscript>
        <a href="#main" className="btn btn-sm fixed top-3 left-3 z-[60] -translate-y-24 focus:translate-y-0">Skip to content</a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
