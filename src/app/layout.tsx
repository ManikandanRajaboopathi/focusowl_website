import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { SITE_URL, siteConfig } from "@/lib/site";
import "./globals.css";

/** Body / controls — Inter 400–700 (export parity). */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

/** Headlines — Plus Jakarta Sans 600–800 (C7: 800 for Contact/Home/Products). */
const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.tagline,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <head>
        {/*
          Material Symbols Outlined — single consistent stylesheet (Family A/B icon parity).
          Variable icon font; not bundled via next/font (Pages Router eslint rules N/A in App Router).
        */}
        {/* eslint-disable-next-line @next/next/google-font-display, @next/next/no-page-custom-font -- App Router root layout; Material Symbols is an icon ligature font, not a text webfont */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block"
        />
      </head>
      <body className="min-h-full flex flex-col font-body text-body-md">
        {children}
      </body>
    </html>
  );
}
