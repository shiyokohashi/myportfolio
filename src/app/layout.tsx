import type { Metadata } from "next";
import localFont from "next/font/local";

import { ScrollChrome } from "@/components/ScrollChrome";
import { VideoBackground } from "@/components/VideoBackground";
import { HorseSpeedProvider } from "@/contexts/HorseSpeedContext";
import { ScrollRevealProvider } from "@/contexts/ScrollRevealContext";
import { cn } from "@/lib/utils";

import "./globals.css";

/**
 * Display / headings: Scral Serif (OFL, see src/fonts/OFL-ScralSerif.txt). It has one
 * weight; naming the whole range stops browsers from faking a bold.
 */
const scralSerif = localFont({
  src: "../fonts/ScralSerif-Regular.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-scral-serif",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

export const metadata: Metadata = {
  title: {
    default: "Shiyo Ohashi",
    template: "%s · Shiyo Ohashi",
  },
  description:
    "Designer and builder, studying Cognitive Science at UC San Diego. I bring whimsy to tech.",
  metadataBase: new URL("https://shiyoohashi.com"),
  openGraph: {
    type: "website",
    siteName: "Shiyo Ohashi",
    title: "Shiyo Ohashi",
    description:
      "Designer and builder, studying Cognitive Science at UC San Diego. I bring whimsy to tech.",
    images: ["/og.png"], // the top of the homepage (DEFAULT_SHARE_IMAGE in lib/metadata.ts)
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn("h-full overflow-x-hidden antialiased", scralSerif.variable)}
    >
      <body className="relative min-h-full overflow-x-hidden bg-transparent font-sans text-zinc-900 antialiased">
        <HorseSpeedProvider>
          <ScrollRevealProvider>
            <VideoBackground />
            <ScrollChrome />
            {children}
          </ScrollRevealProvider>
        </HorseSpeedProvider>
      </body>
    </html>
  );
}
