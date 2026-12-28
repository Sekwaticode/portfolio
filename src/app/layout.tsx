import type { Metadata } from "next";
import { DM_Mono, DM_Sans } from "next/font/google";
import { ThemeScript } from "@/components/theme-script";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  // Makes the link preview image an absolute URL, which X, WhatsApp, etc. require
  metadataBase: new URL("https://lebogangsekwati.netlify.app"),
  title: "Lebogang Sekwati",
  description: "Portfolio of Lebogang Sekwati, designer and front-end developer working with React, Next.js, TypeScript and Tailwind CSS.",
  // Link previews. The image is opengraph-image.jpg in this folder; each page's own
  // title and description are used, so don't set them here.
  openGraph: {
    type: "website",
    siteName: "Lebogang Sekwati",
    locale: "en_ZA",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${dmSans.variable} ${dmMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <ThemeScript />
        {children}
      </body>
    </html>
  );
}
