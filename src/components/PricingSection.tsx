"use client";

import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PRICING_TIERS } from "@/data/auditData";
import { useLanguage } from "@/i18n/LanguageContext";
import type { AuditPackageOption } from "@/lib/submitAudit";
import { EyebrowBadge, Reveal } from "./BrandMark";

export function PricingSection({
  onSelectPackage,
}: {
  onSelectPackage: (pkg: AuditPackageOption) => void;
}) {
  const { t, dir } = useLanguage();

  return (
    <section
      id="pricing"
      className="relative overflow-hidden bg-[#06030F] py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/18 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <EyebrowBadge>{t.pricing.eyebrow}</EyebrowBadge>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {t.pricing.titlePrefix}{" "}
              <span className="text-violet-300">
                {t.pricing.titleHighlight}
              </span>
            </h2>
          </div>

          <span className="inline-flex w-fit items-center rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 font-mono text-xs text-zinc-300">
            {t.pricing.oneTimePill}
          </span>
        </Reveal>

        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
          {PRICING_TIERS.map((tier, idx) => {
            const isFeatured = Boolean(tier.featured);
            const localized = t.pricing.tiers[idx];
            return (
              <Reveal key={tier.id} delay={idx * 0.06} className="flex">
                <div
                  className={`flex w-full flex-col justify-between rounded-2xl p-7 transition-transform duration-200 ${
                    isFeatured
                      ? "glass-card-featured lg:-translate-y-2"
                      : "glass-card hover:border-violet-400/35"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg font-bold text-white">
                        {localized.name}
                      </h3>
                      {isFeatured && (
                        <span className="rounded-full border border-white/35 bg-white/15 px-3 py-0.5 font-mono text-[11px] font-semibold text-white">
                          {t.pricing.recommended}
                        </span>
                      )}
                    </div>

                    <p
                      className={`mt-2 text-sm ${
                        isFeatured ? "text-violet-100/90" : "text-[#B4B0C8]"
                      }`}
                    >
                      {localized.subtitle}
                    </p>

                    <div className="mt-6 flex items-baseline gap-2 border-b border-white/15 pb-6">
                      <span dir="ltr" className="text-4xl font-extrabold tracking-tight text-white">
                        {tier.price}
                      </span>
                      <span
                        className={`font-mono text-xs ${
                          isFeatured ? "text-violet-100/80" : "text-zinc-400"
                        }`}
                      >
                        {t.pricing.oneTimeLabel}
                      </span>
                    </div>

                    <ul className="mt-6 space-y-3.5">
                      {localized.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm leading-snug"
                        >
                          <CheckCircle2
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              isFeatured ? "text-white" : "text-violet-300"
                            }`}
                          />
                          <span
                            className={
                              isFeatured ? "text-white/95" : "text-zinc-200"
                            }
                          >
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPackage(tier.packageOption)}
                    className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#080414] transition-all hover:bg-violet-100"
                  >
                    <span>{localized.cta}</span>
                    <ArrowRight className={`h-4 w-4 ${dir === "rtl" ? "rotate-180" : ""}`} />
                  </button>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
