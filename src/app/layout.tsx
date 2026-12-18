import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shortlistai.com"),
  title: "Shortlist AI — B2A Website Readiness Auditor",
  description:
    "We audit B2B SaaS websites across 10 B2A checkpoints and ship deployment-ready fixes — verified /llms.txt, structured JSON-LD schema, and agent-readable HTML.",
  openGraph: {
    title: "Shortlist AI — B2A Website Readiness Auditor",
    description:
      "Make your B2B SaaS website visible to AI search agents and LLM buyers with verified /llms.txt, JSON-LD schema, and SSR clarity.",
    url: "https://shortlistai.com",
    siteName: "Shortlist AI",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shortlist AI — B2A Website Readiness Auditor",
    description:
      "10-point B2A website readiness audits and deployment-ready fixes for B2B SaaS teams.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} dark h-full`}
    >
      <body className="min-h-full bg-[#06030F] text-white antialiased selection:bg-violet-500/35 selection:text-white">
        {children}
      </body>
    </html>
  );
}
