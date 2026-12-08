import type { Metadata } from "next";
import localFont from "next/font/local";
import SiteShell from "./components/SiteShell";
import WebAnalytics from "./components/WebAnalytics";

import { site } from "@/lib/site";
import "./globals.css";
import "./modern.css";
const shareTitle = "Vintage Photobooth Hire London | PIXÜ Studios";
const shareDescription =
  "Vintage photobooth hire in London and surrounding areas for events, brand activations, parties and more. High-quality photographs, instant prints and personalised keepsakes.";
const shareImage = new URL(
  "/pixu-social-preview.png",
  site.url,
).toString();
const manrope = localFont({
  variable: "--font-manrope",
  src: "./fonts/Manrope.woff2",
  weight: "200 800",
  display: "swap",
});
const handwriting = localFont({
  variable: "--font-handwriting",
  src: "./fonts/Allura-Regular.ttf",
  weight: "400",
  display: "swap",
});
const cormorant = localFont({
  variable: "--font-cormorant",
  src: [
    {
      path: "./fonts/CormorantGaramond.woff2",
      weight: "300 700",
      style: "normal",
    },
    {
      path: "./fonts/CormorantGaramond-Italic.woff2",
      weight: "300 700",
      style: "italic",
    },
  ],
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: shareTitle, template: "%s | PIXÜ Studios" },
  description: shareDescription,
  alternates: { canonical: site.url },
  openGraph: {
    title: shareTitle,
    description: shareDescription,
    url: site.url,
    siteName: site.name,
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: shareImage,
        width: 1200,
        height: 630,
        alt: "Where moments are happily documented. Vintage photobooth hire for events worth remembering.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: shareTitle,
    description: shareDescription,
    images: [shareImage],
  },
  robots:
    process.env.NEXT_PUBLIC_SITE_URL && process.env.VERCEL_ENV !== "preview"
      ? { index: true, follow: true }
      : { index: false, follow: false },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${manrope.variable} ${cormorant.variable} ${handwriting.variable}`}
    >
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteShell>{children}</SiteShell>
        <WebAnalytics />
      </body>
    </html>
  );
}
