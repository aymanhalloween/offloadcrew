import Navigation from "@/components/Navigation";
import Hero from "@/components/sections/Hero";
import Problem from "@/components/sections/Problem";
import WhatWeHandle from "@/components/sections/WhatWeHandle";
import HowItWorks from "@/components/sections/HowItWorks";
import Pricing from "@/components/sections/Pricing";
import FAQ from "@/components/sections/FAQ";
import ImageStrip from "@/components/sections/ImageStrip";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";
import { FAQ_ITEMS } from "@/lib/constants";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "OffloadCrew",
      url: "https://offloadcrew.com",
      description:
        "Pre-vetted virtual assistants for construction companies. Back-office staffing for contractors, builders, and trades companies.",
      serviceType: "Staffing and Recruiting",
      areaServed: "US",
    },
    {
      "@type": "Service",
      name: "Construction Back-Office Staffing",
      provider: {
        "@type": "Organization",
        name: "OffloadCrew",
      },
      description:
        "Dedicated virtual assistants for contractors handling permits, invoicing, scheduling, bookkeeping, and back-office admin.",
      offers: [
        {
          "@type": "Offer",
          name: "Part-Time Assistant",
          description: "20 hours/week of dedicated back-office support",
          priceSpecification: {
            "@type": "PriceSpecification",
            price: "1200",
            priceCurrency: "USD",
            unitText: "MONTH",
          },
        },
        {
          "@type": "Offer",
          name: "Full-Time Assistant",
          description: "40 hours/week of full back-office coverage",
          priceSpecification: {
            "@type": "PriceSpecification",
            price: "2000",
            priceCurrency: "USD",
            unitText: "MONTH",
          },
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navigation />
      <main>
        <Hero />
        <Problem />
        <WhatWeHandle />
        <ImageStrip />
        <HowItWorks />
        <Pricing />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
