import { FAQ_ITEMS } from "@/data/auditData";
import { ShortlistLanding } from "@/components/ShortlistLanding";

const softwareApplicationSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Shortlist AI",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: "https://shortlistai.com",
  description:
    "B2A (Business-to-Agent) Website Readiness Auditor for B2B SaaS websites. Audits 10 deterministic checkpoints and delivers verified /llms.txt, JSON-LD schema, and agent-readable HTML fixes.",
  offers: {
    "@type": "AggregateOffer",
    priceCurrency: "USD",
    lowPrice: "0",
    highPrice: "200",
    offerCount: "3",
  },
  publisher: {
    "@type": "Organization",
    name: "Shortlist AI",
    url: "https://shortlistai.com",
    email: "hello@shortlistai.com",
    logo: "https://shortlistai.com/logo.png",
  },
};

const faqPageSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareApplicationSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqPageSchema),
        }}
      />
      <ShortlistLanding />
    </>
  );
}
