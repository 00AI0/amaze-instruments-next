import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://amazeinstruments.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Amaze Instruments | Precision for Every Process",
    template: "%s | Amaze Instruments",
  },
  description:
    "Discover dependable laboratory and industrial instruments, backed by expert support from Amaze Instruments.",
  openGraph: {
    title: "Amaze Instruments | Precision for Every Process",
    description:
      "Reliable laboratory and industrial instruments engineered for accuracy, safety, and long-term performance.",
    url: siteUrl,
    siteName: "Amaze Instruments",
    type: "website",
    images: [{ url: "/images/og-cover.svg", width: 1200, height: 630, alt: "Amaze Instruments" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Amaze Instruments | Precision for Every Process",
    description: "Laboratory and industrial instruments for confident, accurate work.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
