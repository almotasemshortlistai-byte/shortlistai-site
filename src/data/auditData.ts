import type { AuditPackageOption } from "@/lib/submitAudit";

export type CheckStatus = "PASS" | "WARN" | "FAIL";

export interface B2ACheckpoint {
  id: number;
  title: string;
  status: CheckStatus;
  score: string;
  category: string;
  finding: string;
}

export const SAMPLE_AUDIT_CHECKLIST: B2ACheckpoint[] = [
  {
    id: 1,
    title: "AI Crawler Access in robots.txt",
    status: "PASS",
    score: "1.0",
    category: "Crawlability",
    finding: "OAI-SearchBot, ClaudeBot, and PerplexityBot are allowed cleanly.",
  },
  {
    id: 2,
    title: "LLM-Friendly Summary (/llms.txt)",
    status: "FAIL",
    score: "0.0",
    category: "Discovery",
    finding: "Returns 404 at root domain; agents fall back to noisy page scraping.",
  },
  {
    id: 3,
    title: "Explicit HTML Pricing & Tiers",
    status: "PASS",
    score: "1.0",
    category: "Commercial",
    finding: "Plan names, currency, and billing cadence render in plain HTML.",
  },
  {
    id: 4,
    title: "Structured Data (Schema / JSON-LD)",
    status: "WARN",
    score: "0.5",
    category: "Entities",
    finding: "Base Organization markup exists, but SoftwareApplication & Offers are missing.",
  },
  {
    id: 5,
    title: "Non-JS / SSR Content Availability",
    status: "PASS",
    score: "1.0",
    category: "Rendering",
    finding: "~1,824 SSR words readable in initial HTML response without JS hydration.",
  },
  {
    id: 6,
    title: "Value Proposition Clarity (Title / H1 / Meta)",
    status: "PASS",
    score: "1.0",
    category: "Positioning",
    finding: "H1 and meta description define product category and target buyer clearly.",
  },
  {
    id: 7,
    title: "Semantic HTML & Heading Hierarchy",
    status: "PASS",
    score: "1.0",
    category: "Structure",
    finding: "Logical H1–H3 tree with clean landmark regions (<main>, <nav>, <footer>).",
  },
  {
    id: 8,
    title: "FAQ & Buyer Trust Signals",
    status: "WARN",
    score: "0.5",
    category: "Trust",
    finding: "Customer proof is visible, but structured buyer FAQ & FAQPage schema are missing.",
  },
  {
    id: 9,
    title: "Form & CTA Accessibility for Agents",
    status: "PASS",
    score: "1.0",
    category: "Actions",
    finding: "Primary CTAs use descriptive anchor text and standard HTML elements.",
  },
  {
    id: 10,
    title: "XML Sitemap Availability",
    status: "PASS",
    score: "1.0",
    category: "Discovery",
    finding: "Valid /sitemap.xml discovered and referenced inside robots.txt.",
  },
];

export interface DeliverableTab {
  id: "llms" | "software" | "faq";
  label: string;
  filename: string;
  description: string;
  code: string;
}

export const DELIVERABLE_TABS: DeliverableTab[] = [
  {
    id: "llms",
    label: "/llms.txt",
    filename: "public/llms.txt",
    description:
      "Concise Markdown index at your root domain giving LLM agents canonical product, pricing, and documentation links in one fetch.",
    code: `# AcmeFlow

> Automated revenue reconciliation and usage-billing ledger for B2B SaaS finance teams.

## Core Product
- [Platform Overview](https://acmeflow.example/platform): Real-time Stripe, NetSuite, and usage event sync.
- [Pricing & Plans](https://acmeflow.example/pricing): Starter ($199/mo), Growth ($499/mo), Enterprise (custom).
- [Security & SOC 2](https://acmeflow.example/security): SOC 2 Type II report, GDPR DPA, and read-only ledger roles.

## Documentation & API
- [API Reference](https://acmeflow.example/docs/api): REST and webhook ingestion endpoints.
- [Changelog](https://acmeflow.example/changelog): Monthly release notes and schema updates.

## Contact
- Sales & Demos: sales@acmeflow.example`,
  },
  {
    id: "software",
    label: "SoftwareApplication JSON-LD",
    filename: "schema/software-application.json",
    description:
      "Typed entity graph linking your SaaS product, category, pricing tiers, and vendor organization for answer engines.",
    code: `{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "AcmeFlow",
  "applicationCategory": "BusinessApplication",
  "operatingSystem": "Web",
  "url": "https://acmeflow.example",
  "description": "Automated revenue reconciliation and usage-billing ledger for B2B SaaS finance teams.",
  "offers": {
    "@type": "AggregateOffer",
    "priceCurrency": "USD",
    "lowPrice": "199",
    "highPrice": "499",
    "offerCount": "2"
  },
  "publisher": {
    "@type": "Organization",
    "name": "AcmeFlow Inc.",
    "url": "https://acmeflow.example"
  }
}`,
  },
  {
    id: "faq",
    label: "FAQPage JSON-LD",
    filename: "schema/faq-page.json",
    description:
      "Machine-readable buyer Q&A aligned 1:1 with visible HTML FAQ copy so agents cite accurate onboarding, security, and pricing answers.",
    code: `{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How long does AcmeFlow take to connect with Stripe and NetSuite?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Most B2B finance teams connect Stripe and NetSuite via OAuth in under 15 minutes with zero engineering tickets."
      }
    },
    {
      "@type": "Question",
      "name": "Does AcmeFlow support usage-based and tiered SaaS pricing?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. AcmeFlow reconciles flat subscriptions, seat upgrades, metered events, and annual prepayments automatically."
      }
    }
  ]
}`,
  },
];

export const ECOSYSTEM_STANDARDS = [
  { name: "OAI-SearchBot", tag: "OpenAI" },
  { name: "ClaudeBot", tag: "Anthropic" },
  { name: "PerplexityBot", tag: "Perplexity" },
  { name: "Google-Extended", tag: "Gemini" },
  { name: "Schema.org", tag: "JSON-LD" },
  { name: "/llms.txt", tag: "Spec" },
] as const;

export const HONEST_METRICS = [
  {
    value: "10",
    caption:
      "Deterministic B2A checkpoints across crawlability, schema, and HTML clarity.",
  },
  {
    value: "~48h",
    caption:
      "Typical turnaround from domain submission to deployment-ready fixes.",
  },
  {
    value: "8.0/10",
    caption:
      "Public sample baseline on senja.io — still missing 3 high-impact fixes.",
  },
] as const;

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  subtitle: string;
  features: string[];
  ctaLabel: string;
  packageOption: AuditPackageOption;
  featured?: boolean;
  badge?: string;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "free-teaser",
    name: "Free Teaser",
    price: "$0",
    subtitle: "Quick diagnostic snapshot for early validation.",
    features: [
      "Public scan snapshot across core B2A signals",
      "2 concrete high-impact gaps identified",
      "Plain-English priority note for your team",
      "Delivered via email — no credit card required",
    ],
    ctaLabel: "Request Free Audit",
    packageOption: "Free 2-Gap Teaser Audit ($0)",
  },
  {
    id: "quick-fix-pack",
    name: "Quick Fix Pack",
    price: "$50",
    badge: "Recommended",
    featured: true,
    subtitle: "Complete audit report and custom agent-ready drafts.",
    features: [
      "Complete 10-point B2A audit report & score",
      "Custom verified /llms.txt draft for your product",
      "SoftwareApplication & FAQPage JSON-LD drafts",
      "Prioritized fix checklist (~24–48h delivery)",
    ],
    ctaLabel: "Select Quick Fix",
    packageOption: "Quick Fix Pack ($50)",
  },
  {
    id: "full-implementation",
    name: "Full Implementation",
    price: "$200",
    subtitle: "Ship-ready files, copy refinements, and verification.",
    features: [
      "Everything in Quick Fix Pack included",
      "Implementation-ready files & PR guidance",
      "Refined HTML pricing & FAQ copy recommendations",
      "robots.txt & sitemap check + 1 post-deploy re-audit",
    ],
    ctaLabel: "Select Full Pack",
    packageOption: "Full Implementation ($200)",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What is B2A (Business-to-Agent) readiness?",
    answer:
      "B2A readiness measures how cleanly AI search crawlers and LLM buyer agents (such as ChatGPT Search, Claude, Perplexity, and Gemini) can fetch, parse, and verify your SaaS product, pricing, and trust signals without brittle client-side JavaScript scraping.",
  },
  {
    question: "Do you need access to our codebase or CMS?",
    answer:
      "No. For the Free Teaser and Quick Fix Pack, we audit your live public site and send you ready-to-paste files (/llms.txt, JSON-LD blocks, and a prioritized checklist). Even for Full Implementation, you can apply our PR-ready files yourself or grant scoped repo access if preferred.",
  },
  {
    question: "How fast is delivery?",
    answer:
      "Free 2-Gap Teaser snapshots are typically sent within 24 hours. Quick Fix Packs ship within 24–48 hours, and Full Implementation packages include a post-deploy verification pass once your changes go live.",
  },
  {
    question: "Is senja.io a paying client?",
    answer:
      "No — senja.io is an independent public sample audit conducted in December 2026 solely to demonstrate our 10 deterministic B2A checkpoints on a real SaaS website.",
  },
  {
    question: "What if our site already scores 8/10?",
    answer:
      "Most modern SaaS sites already nail SSR rendering and clean H1s, yet still miss 2–3 high-leverage machine signals like /llms.txt, SoftwareApplication pricing Offers, or FAQPage JSON-LD. Fixing those final gaps takes minimal engineering effort and prevents agents from guessing or omitting your pricing.",
  },
];
