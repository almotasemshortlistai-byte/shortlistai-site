"use client";

import { useState } from "react";
import { ChevronDown, Globe, Mail } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { BrandMark, EyebrowBadge, Reveal } from "./BrandMark";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { t } = useLanguage();

  return (
    <section
      id="faq"
      className="border-t border-white/[0.06] bg-[#080414] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <EyebrowBadge>{t.faq.eyebrow}</EyebrowBadge>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {t.faq.titlePrefix}{" "}
            <span className="text-violet-300">{t.faq.titleHighlight}</span>
          </h2>
        </Reveal>

        <div className="mt-10 space-y-3.5">
          {t.faq.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <Reveal key={idx} delay={idx * 0.04}>
                <div className="glass-card overflow-hidden rounded-2xl transition-colors hover:border-violet-400/35">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenIndex((prev) => (prev === idx ? null : idx))
                    }
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-start"
                  >
                    <span className="text-sm font-semibold text-white sm:text-base">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-violet-300 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="border-t border-white/[0.06] px-6 pb-5 pt-3.5 text-sm leading-relaxed text-[#B4B0C8]">
                      {item.answer}
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Footer({ onOpenAudit }: { onOpenAudit: () => void }) {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-white/[0.08] bg-[#06030F] pb-10 pt-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#" className="inline-flex items-center gap-2.5 text-white">
              <BrandMark className="h-8 w-8" />
              <span className="text-lg font-bold tracking-tight">
                Shortlist <span className="text-violet-300">AI</span>
              </span>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#B4B0C8]">
              {t.footer.tagline}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                dir="ltr"
                href="https://shortlistai.com"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-zinc-300 transition-colors hover:border-violet-400/40 hover:text-white"
              >
                <Globe className="h-3.5 w-3.5 text-violet-300" />
                <span>shortlistai.com</span>
              </a>
              <a
                dir="ltr"
                href="mailto:hello@shortlistai.com"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-zinc-300 transition-colors hover:border-violet-400/40 hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 text-violet-300" />
                <span>hello@shortlistai.com</span>
              </a>
              <LanguageSwitcher align="start" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-7 md:justify-items-end">
            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-white">
                {t.footer.productHeading}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#B4B0C8]">
                <li>
                  <a href="#how-it-works" className="hover:text-white">
                    {t.nav.howItWorks}
                  </a>
                </li>
                <li>
                  <a href="#sample-audit" className="hover:text-white">
                    {t.nav.sampleAudit}
                  </a>
                </li>
                <li>
                  <a href="#checklist" className="hover:text-white">
                    {t.nav.checklist}
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-white">
                    {t.nav.pricing}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-white">
                {t.footer.resourcesHeading}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#B4B0C8]">
                <li>
                  <a href="#deliverables" className="hover:text-white">
                    {t.nav.deliverables}
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white">
                    {t.nav.faq}
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenAudit}
                    className="text-start hover:text-white"
                  >
                    {t.footer.freeAudit}
                  </button>
                </li>
                <li>
                  <a
                    dir="ltr"
                    href="mailto:hello@shortlistai.com"
                    className="hover:text-white"
                  >
                    hello@shortlistai.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/[0.08] pt-6 text-xs text-zinc-500 sm:flex-row">
          <p>{t.footer.copyright}</p>
          <div dir="ltr" className="flex items-center gap-4 font-mono text-[11px]">
            <a href="/llms.txt" className="hover:text-zinc-300">
              /llms.txt
            </a>
            <a href="/robots.txt" className="hover:text-zinc-300">
              /robots.txt
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
