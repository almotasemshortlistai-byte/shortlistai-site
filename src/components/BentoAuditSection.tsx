"use client";

import { ArrowRight, CheckCircle2, FileCode, FileText, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { EyebrowBadge, Reveal, StatusPill } from "./BrandMark";

export function BentoAuditSection() {
  const { t, dir } = useLanguage();

  return (
    <section
      id="sample-audit"
      className="relative bg-[#06030F] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <EyebrowBadge>{t.bento.eyebrow}</EyebrowBadge>
            <h2 className="mt-4 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {t.bento.titlePrefix}{" "}
              <span className="italic text-violet-300">
                {t.bento.titleHighlight}
              </span>
            </h2>
          </div>

          <a
            href="#checklist"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-gradient-to-r from-[#C4B5FD] to-[#8B5CF6] px-5 py-2.5 text-xs font-semibold text-[#080414] shadow-[0_0_24px_rgba(139,92,246,0.35)] transition-all hover:brightness-110"
          >
            <span>{t.bento.cta}</span>
            <ArrowRight className={`h-3.5 w-3.5 ${dir === "rtl" ? "rotate-180" : ""}`} />
          </a>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Card 1 */}
          <Reveal delay={0.04} className="lg:col-span-5">
            <div className="glass-card flex h-full flex-col justify-between rounded-2xl p-6 transition-colors hover:border-violet-400/35">
              <div dir="ltr" className="rounded-xl border border-white/[0.08] bg-[#080414] p-4">
                <div className="flex items-center justify-between border-b border-white/[0.07] pb-2.5">
                  <div className="flex items-center gap-2">
                    <FileText className="h-3.5 w-3.5 text-violet-300" />
                    <span className="font-mono text-[11px] text-zinc-200">
                      /llms.txt
                    </span>
                  </div>
                  <span className="rounded-full bg-violet-500/20 px-2 py-0.5 font-mono text-[10px] text-violet-200">
                    Markdown Spec
                  </span>
                </div>

                <div className="mt-3 space-y-2 font-mono text-[11px] leading-relaxed text-zinc-300">
                  <p className="text-violet-300"># Product Summary</p>
                  <p className="text-zinc-400">
                    &gt; Canonical SaaS pitch, pricing tiers, and API links.
                  </p>
                  <div className="rounded-lg border border-violet-400/25 bg-violet-500/10 p-2 text-[10px] text-violet-200">
                    - [Pricing](/pricing): Starter, Growth, Enterprise
                    <br />- [Security](/security): SOC 2 Type II &amp; DPA
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="text-lg font-bold text-white">
                  {t.bento.card1Title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B4B0C8]">
                  {t.bento.card1Desc}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Card 2 */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="glass-card flex h-full flex-col justify-between rounded-2xl p-6 transition-colors hover:border-violet-400/45">
              <div className="rounded-xl border border-violet-400/25 bg-[#080414] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-3">
                  <span className="font-mono text-[11px] font-medium text-violet-200">
                    {t.bento.card2Header}
                  </span>
                  <span dir="ltr" className="font-mono text-[11px] text-zinc-400">
                    8.0 → 10.0
                  </span>
                </div>

                <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                      {t.bento.card2Baseline}
                    </p>
                    <ul className="mt-2.5 space-y-2 text-xs text-zinc-300">
                      <li className="flex items-center justify-between gap-2">
                        <span dir="ltr" className="font-mono text-[11px]">404 /llms.txt</span>
                        <StatusPill status="FAIL" />
                      </li>
                      <li className="flex items-center justify-between gap-2">
                        <span>{t.hero.gapSchemaDesc}</span>
                        <StatusPill status="WARN" />
                      </li>
                      <li className="flex items-center justify-between gap-2">
                        <span dir="ltr" className="font-mono text-[11px]">FAQ: False</span>
                        <StatusPill status="WARN" />
                      </li>
                    </ul>
                  </div>

                  <div className="rounded-xl border border-violet-400/35 bg-violet-500/[0.08] p-3.5">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-violet-200">
                      {t.bento.card2Target}
                    </p>
                    <ul className="mt-2.5 space-y-2 text-xs text-zinc-100">
                      <li className="flex items-center justify-between gap-2">
                        <span dir="ltr" className="font-mono text-[11px]">/llms.txt</span>
                        <StatusPill status="PASS" />
                      </li>
                      <li className="flex items-center justify-between gap-2">
                        <span dir="ltr" className="font-mono text-[11px]">
                          SoftwareApplication + FAQPage
                        </span>
                        <StatusPill status="PASS" />
                      </li>
                      <li className="flex items-center justify-between gap-2">
                        <span dir="ltr" className="font-mono text-[11px]">FAQ: True</span>
                        <StatusPill status="PASS" />
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="text-lg font-bold text-white">
                  {t.bento.card2Title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B4B0C8]">
                  {t.bento.card2Desc}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Card 3 */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <div className="glass-card flex h-full flex-col justify-between rounded-2xl p-6 transition-colors hover:border-violet-400/35">
              <div className="grid gap-3 rounded-xl border border-white/[0.08] bg-[#080414] p-4 sm:grid-cols-12">
                <div className="flex flex-col justify-between rounded-xl bg-gradient-to-br from-[#A78BFA]/85 via-[#8B5CF6]/75 to-[#6D28D9]/85 p-3.5 text-white sm:col-span-5">
                  <div>
                    <div className="flex items-center justify-between">
                      <FileCode className="h-4 w-4 text-white/90" />
                      <span className="rounded-full bg-black/25 px-2 py-0.5 font-mono text-[10px]">
                        JSON-LD
                      </span>
                    </div>
                    <p className="mt-3 text-sm font-bold leading-snug">
                      SoftwareApplication Graph
                    </p>
                    <p className="mt-1 text-[11px] text-violet-100/90">
                      {t.bento.card3BadgeDesc}
                    </p>
                  </div>
                  <div className="mt-3 inline-flex items-center gap-1.5 font-mono text-[10px] text-white/95">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>{t.bento.card3Validated}</span>
                  </div>
                </div>

                <div
                  dir="ltr"
                  className="rounded-xl border border-white/[0.07] bg-black/40 p-3 sm:col-span-7"
                >
                  <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
                    <span className="font-mono text-[10px] text-zinc-400">
                      software-application.json
                    </span>
                    <a
                      href="#deliverables-code"
                      className="font-mono text-[10px] text-violet-300 hover:text-violet-200"
                    >
                      {t.bento.card3CopyLink}
                    </a>
                  </div>
                  <pre className="mt-2 overflow-x-auto font-mono text-[11px] leading-relaxed text-zinc-300">
{`"@type": "SoftwareApplication",
"applicationCategory": "BusinessApplication",
"offers": {
  "@type": "AggregateOffer",
  "priceCurrency": "USD",
  "lowPrice": "49",
  "highPrice": "299"
}`}
                  </pre>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="text-lg font-bold text-white">
                  {t.bento.card3Title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B4B0C8]">
                  {t.bento.card3Desc}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Card 4 */}
          <Reveal delay={0.16} className="lg:col-span-5">
            <div className="glass-card flex h-full flex-col justify-between rounded-2xl p-6 transition-colors hover:border-violet-400/35">
              <div className="flex flex-col items-center justify-center rounded-xl border border-white/[0.08] bg-[#080414] px-4 py-6 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-400/30 bg-violet-500/15 shadow-[0_0_24px_rgba(139,92,246,0.3)]">
                  <ShieldCheck className="h-6 w-6 text-violet-300" />
                </div>

                <div className="mt-4 w-full space-y-2 text-start">
                  <div className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-1.5 text-xs">
                    <span dir="ltr" className="font-mono text-zinc-300">robots.txt</span>
                    <StatusPill status="PASS" />
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-1.5 text-xs">
                    <span className="text-zinc-300">{t.bento.card4SsrWords}</span>
                    <StatusPill status="PASS" />
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-1.5 text-xs">
                    <span className="text-zinc-300">{t.bento.card4Pricing}</span>
                    <StatusPill status="PASS" />
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="text-lg font-bold text-white">
                  {t.bento.card4Title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B4B0C8]">
                  {t.bento.card4Desc}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
