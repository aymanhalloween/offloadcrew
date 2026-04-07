import type { Metadata } from "next";
import { Instrument_Sans, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  weight: ["400", "500"],
});

const siteUrl = "https://offloadcrew.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "OffloadCrew \u2014 Back-Office Staffing for Contractors",
    template: "%s | OffloadCrew",
  },
  description:
    "Back-office help for contractors. Permits, invoicing, scheduling \u2014 handled. Dedicated virtual assistants vetted for construction. Starting at $1,200/mo.",
  keywords: [
    "construction virtual assistant",
    "contractor back office",
    "construction staffing",
    "virtual assistant for contractors",
    "construction admin help",
    "offshore staffing construction",
    "permit management",
    "construction invoicing help",
    "trades company assistant",
    "construction bookkeeping",
  ],
  authors: [{ name: "OffloadCrew" }],
  creator: "OffloadCrew",
  publisher: "OffloadCrew",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "OffloadCrew",
    title: "OffloadCrew \u2014 Back-Office Staffing for Contractors",
    description:
      "Dedicated back-office assistants for contractors. Permits, invoicing, scheduling \u2014 handled. Starting at $1,200/mo.",
  },
  twitter: {
    card: "summary_large_image",
    title: "OffloadCrew \u2014 Back-Office Staffing for Contractors",
    description:
      "Dedicated back-office assistants for contractors. Permits, invoicing, scheduling \u2014 handled. Starting at $1,200/mo.",
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://cal.com" />
      </head>
      <body
        className={`${instrumentSans.variable} ${dmSans.variable} ${jetbrainsMono.variable} antialiased font-[family-name:var(--font-dm-sans)]`}
      >
        {children}
      </body>
    </html>
  );
}
