"use client";

import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { Reveal } from "./BrandMark";

export function BrandCalloutSection({
  onOpenTeaser,
}: {
  onOpenTeaser: () => void;
}) {
  const { t, dir } = useLanguage();

  return (
    <section className="relative overflow-hidden border-y border-white/[0.06] bg-[#080414] py-20 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/4 top-1/2 h-[320px] w-[420px] -translate-y-1/2 rounded-full bg-violet-600/15 blur-[120px]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <Reveal className="lg:col-span-7">
          <div dir="ltr" className="relative flex flex-col items-start">
            <div className="mb-3 flex flex-wrap gap-2">
              <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-zinc-300">
                B2A Ready
              </span>
              <span className="rounded-full border border-violet-400/35 bg-violet-500/15 px-3 py-1 font-mono text-[11px] text-violet-200">
                /llms.txt
              </span>
            </div>

            <div className="select-none text-5xl font-extrabold tracking-tighter text-white sm:text-7xl lg:text-[84px] lg:leading-none">
              shortlist
              <span className="ml-2 text-violet-300">ai</span>
            </div>

            <div className="mt-3">
              <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-zinc-300">
                JSON-LD
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-5">
          <p className="text-base leading-relaxed text-[#B4B0C8] sm:text-lg">
            {t.callout.pitch}
          </p>

          <button
            type="button"
            onClick={onOpenTeaser}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C4B5FD] via-[#A78BFA] to-[#8B5CF6] px-6 py-3 text-sm font-semibold text-[#080414] shadow-[0_0_26px_rgba(139,92,246,0.4)] transition-all hover:brightness-110"
          >
            <span>{t.callout.cta}</span>
            <ArrowRight className={`h-4 w-4 ${dir === "rtl" ? "rotate-180" : ""}`} />
          </button>
        </Reveal>
      </div>
    </section>
  );
}
