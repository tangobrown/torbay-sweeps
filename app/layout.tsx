import type { Metadata, Viewport } from "next";
import { Public_Sans } from "next/font/google";
import { Suspense } from "react";

import { Footer } from "@/components/Footer";
import { Header, RoutedHeader } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/content/site";
import { localBusinessJsonLd } from "@/lib/seo";

import "./globals.css";

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Torbay Sweeps - Chimney Sweeping & Stove Installations in Torbay",
    template: "%s | Torbay Sweeps",
  },
  description:
    "At Torbay sweeps, we pride ourselves on offering quality chimney sweeping services to Brixham, Paignton, Torquay, South Hams, and surrounding areas.",
  applicationName: site.name,
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0c0c0c",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={publicSans.variable}>
      <body className="flex min-h-dvh flex-col">
        <Suspense fallback={<Header pathname={null} />}>
          <RoutedHeader />
        </Suspense>
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer />
        <JsonLd data={localBusinessJsonLd()} />
      </body>
    </html>
  );
}
