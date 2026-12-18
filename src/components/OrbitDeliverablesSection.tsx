"use client";

import { ArrowRight } from "lucide-react";
import { HONEST_METRICS } from "@/data/auditData";
import { useLanguage } from "@/i18n/LanguageContext";
import { BrandMark, Reveal } from "./BrandMark";

const ORBIT_BADGES = [
  { label: "OAI", style: "left-[50%] top-[3%] -translate-x-1/2" },
  { label: "Claude", style: "right-[13%] top-[15%]" },
  { label: "Perplexity", style: "right-[2%] top-[50%] -translate-y-1/2" },
  { label: "Gemini", style: "right-[14%] bottom-[14%]" },
  { label: "JSON-LD", style: "left-[50%] bottom-[3%] -translate-x-1/2" },
  { label: "Sitemap", style: "left-[14%] bottom-[14%]" },
  { label: "/llms.txt", style: "left-[2%] top-[50%] -translate-y-1/2" },
  { label: "robots.txt", style: "left-[12%] top-[15%]" },
] as const;

export function OrbitDeliverablesSection({
  onOpenAudit,
}: {
  onOpenAudit: () => void;
}) {
  const { t, dir } = useLanguage();

  return (
    <section
      id="deliverables"
      className="relative overflow-hidden bg-[#090516] py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2"
      >
        <div className="mx-auto h-[340px] max-w-5xl rounded-full bg-gradient-to-r from-violet-700/20 via-purple-500/30 to-indigo-700/20 blur-[110px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            {t.orbit.titlePrefix}{" "}
            <span className="highlight-word-box mt-2 inline-block rounded-xl px-3.5 py-1 text-white sm:mt-0">
              {t.orbit.titleHighlight}
            </span>
          </h2>
        </Reveal>

        <Reveal delay={0.08} className="mt-12 flex justify-center">
          <div
            dir="ltr"
            className="relative flex h-[310px] w-[310px] items-center justify-center sm:h-[400px] sm:w-[400px]"
          >
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-full border border-white/10"
            />
            <div
              aria-hidden="true"
              className="absolute inset-14 rounded-full border border-violet-400/20 sm:inset-16"
            />
            <div
              aria-hidden="true"
              className="absolute inset-24 rounded-full border border-white/[0.06] sm:inset-28"
            />

            {ORBIT_BADGES.map((badge) => (
              <div
                key={badge.label}
                className={`absolute ${badge.style} flex items-center justify-center rounded-full border border-violet-300/30 bg-[#120C28]/95 px-2.5 py-1.5 font-mono text-[10px] font-medium text-violet-100 shadow-[0_6px_20px_rgba(6,3,15,0.85)] backdrop-blur-md sm:px-3 sm:text-[11px]`}
              >
                {badge.label}
              </div>
            ))}

            <div className="relative z-10 flex h-28 w-28 flex-col items-center justify-center rounded-full border border-violet-300/40 bg-gradient-to-b from-[#1A1038] to-[#0A0618] shadow-[0_0_50px_rgba(139,92,246,0.45)] sm:h-36 sm:w-36">
              <BrandMark className="h-11 w-11 sm:h-14 sm:w-14" />
              <span className="mt-2 text-xs font-bold tracking-tight text-white sm:text-sm">
                Shortlist AI
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12} className="mx-auto mt-8 max-w-xl text-center">
          <p className="text-sm leading-relaxed text-[#B4B0C8] sm:text-base">
            {t.orbit.subtitle}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#deliverables-code"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C4B5FD] via-[#A78BFA] to-[#8B5CF6] px-6 py-3 text-sm font-semibold text-[#080414] shadow-[0_0_26px_rgba(139,92,246,0.42)] transition-all hover:brightness-110"
            >
              <span>{t.orbit.primaryCta}</span>
              <ArrowRight className={`h-4 w-4 ${dir === "rtl" ? "rotate-180" : ""}`} />
            </a>

            <button
              type="button"
              onClick={onOpenAudit}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white transition-all hover:border-violet-400/50 hover:bg-violet-500/10"
            >
              <span>{t.orbit.secondaryCta}</span>
              <ArrowRight
                className={`h-4 w-4 text-violet-300 ${dir === "rtl" ? "rotate-180" : ""}`}
              />
            </button>
          </div>
        </Reveal>

        <Reveal
          delay={0.16}
          className="mt-20 grid gap-8 border-t border-white/[0.08] pt-14 text-center sm:grid-cols-3"
        >
          {HONEST_METRICS.map((metric, idx) => (
            <div key={metric.value} className="mx-auto max-w-xs">
              <div dir="ltr" className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                {metric.value}
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#B4B0C8]">
                {t.orbit.metrics[idx]}
              </p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
