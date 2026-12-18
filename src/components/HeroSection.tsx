"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, FileCode2, LayoutGrid, ShieldAlert, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageContext";
import { EyebrowBadge, StatusPill } from "./BrandMark";

type HeroTab = "overview" | "checks" | "schema" | "llms";

function DottedSphereCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = 560;
    const height = 560;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    const count = 420;
    const points: Array<{ x: number; y: number; z: number }> = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      points.push({
        x: Math.cos(theta) * radiusAtY,
        y,
        z: Math.sin(theta) * radiusAtY,
      });
    }

    let frameId = 0;
    let angle = 0.4;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;
      const r = 210;
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);
      const tilt = 0.28;
      const cosT = Math.cos(tilt);
      const sinT = Math.sin(tilt);

      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        const rx = p.x * cosA - p.z * sinA;
        const rz = p.x * sinA + p.z * cosA;
        const ry = p.y * cosT - rz * sinT;
        const fz = p.y * sinT + rz * cosT;

        const depth = (fz + 1) / 2;
        const alpha = 0.08 + depth * 0.42;
        const dotSize = 0.9 + depth * 1.4;

        ctx.beginPath();
        ctx.arc(cx + rx * r, cy + ry * r, dotSize, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(167, 139, 250, ${alpha.toFixed(3)})`;
        ctx.fill();
      }
    };

    draw();

    if (shouldReduceMotion) return;

    const animate = () => {
      angle += 0.0022;
      draw();
      frameId = window.requestAnimationFrame(animate);
    };

    frameId = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frameId);
  }, [shouldReduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none h-[460px] w-[460px] opacity-75 sm:h-[560px] sm:w-[560px]"
    />
  );
}

const MINI_BARS = [
  { label: "C1", height: "86%", tone: "bg-emerald-400/75" },
  { label: "C2", height: "20%", tone: "bg-red-400/80" },
  { label: "C3", height: "90%", tone: "bg-emerald-400/75" },
  { label: "C4", height: "54%", tone: "bg-amber-400/80" },
  { label: "C5", height: "94%", tone: "bg-emerald-400/75" },
  { label: "C6", height: "88%", tone: "bg-emerald-400/75" },
  { label: "C7", height: "84%", tone: "bg-emerald-400/75" },
  { label: "C8", height: "52%", tone: "bg-amber-400/80" },
  { label: "C9", height: "82%", tone: "bg-emerald-400/75" },
  { label: "C10", height: "92%", tone: "bg-emerald-400/75" },
];

export function HeroSection({ onOpenAudit }: { onOpenAudit: () => void }) {
  const [activeTab, setActiveTab] = useState<HeroTab>("overview");
  const shouldReduceMotion = useReducedMotion();
  const { t, dir } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-[#06030F] pb-16 pt-14 sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <div className="h-[540px] w-[540px] rounded-full bg-violet-600/20 blur-[130px]" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-12 -translate-x-1/2 lg:left-[47%]"
      >
        <DottedSphereCanvas />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <EyebrowBadge>{t.hero.eyebrow}</EyebrowBadge>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[52px] lg:leading-[1.14]">
            {t.hero.titlePrefix}{" "}
            <span className="highlight-word-box mt-2 inline-block rounded-xl px-3.5 py-1 text-white">
              {t.hero.titleHighlight}
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#B4B0C8] sm:text-[17px]">
            {t.hero.subtitleBefore}{" "}
            <code dir="ltr" className="font-mono text-sm text-violet-200">
              /llms.txt
            </code>
            {t.hero.subtitleAfter}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onOpenAudit}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C4B5FD] via-[#A78BFA] to-[#8B5CF6] px-6 py-3 text-sm font-semibold text-[#080414] shadow-[0_0_28px_rgba(139,92,246,0.45)] transition-all hover:brightness-110"
            >
              <span>{t.hero.primaryCta}</span>
              <ArrowRight className={`h-4 w-4 ${dir === "rtl" ? "rotate-180" : ""}`} />
            </button>

            <a
              href="#sample-audit"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white transition-all hover:border-violet-400/50 hover:bg-violet-500/10"
            >
              <span>{t.hero.secondaryCta}</span>
              <ArrowRight
                className={`h-4 w-4 text-violet-300 ${dir === "rtl" ? "rotate-180" : ""}`}
              />
            </a>
          </div>
        </motion.div>

        {/* Right Column: Dark-Glass Dashboard Preview */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <div className="glass-card relative overflow-hidden rounded-2xl p-4 shadow-[0_24px_80px_-20px_rgba(139,92,246,0.35)] sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3.5">
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-violet-400 shadow-[0_0_10px_#a78bfa]" />
                <span className="font-mono text-xs font-medium text-zinc-200">
                  {t.hero.dashHeader}
                </span>
              </div>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-zinc-400">
                {t.hero.dashBadge}
              </span>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-12">
              <div className="flex flex-row gap-1.5 overflow-x-auto sm:col-span-4 sm:flex-col sm:overflow-visible">
                {(
                  [
                    { id: "overview", label: t.hero.tabs.overview, icon: LayoutGrid },
                    { id: "checks", label: t.hero.tabs.checks, icon: CheckCircle2 },
                    { id: "schema", label: t.hero.tabs.schema, icon: FileCode2 },
                    { id: "llms", label: t.hero.tabs.llms, icon: Sparkles },
                  ] as const
                ).map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex shrink-0 items-center gap-2 rounded-xl border px-3 py-2 text-start text-xs font-medium transition-all ${
                        active
                          ? "border-violet-400/50 bg-violet-500/20 text-white shadow-[0_0_18px_rgba(139,92,246,0.22)]"
                          : "border-white/[0.06] bg-white/[0.02] text-zinc-400 hover:border-white/15 hover:text-zinc-200"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0 text-violet-300" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}

                <div className="mt-auto hidden rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 sm:block">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    {t.hero.scanEngineLabel}
                  </p>
                  <p className="mt-1 text-xs font-medium text-zinc-300">
                    {t.hero.scanEngineValue}
                  </p>
                </div>
              </div>

              <div className="sm:col-span-8">
                {activeTab === "overview" && (
                  <div className="space-y-3.5">
                    <div className="rounded-xl border border-white/[0.08] bg-[#090516]/90 p-3.5">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                        {t.hero.readinessScore}
                      </p>
                      <div className="mt-1 flex flex-wrap items-baseline gap-2">
                        <span dir="ltr" className="text-3xl font-extrabold tracking-tight text-white">
                          8.0 / 10
                        </span>
                        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-300">
                          {t.hero.scoreBadge}
                        </span>
                      </div>

                      <div
                        dir="ltr"
                        className="mt-3.5 flex h-12 items-end gap-1.5 border-t border-white/[0.06] pt-2.5"
                      >
                        {MINI_BARS.map((bar) => (
                          <div
                            key={bar.label}
                            className="flex flex-1 flex-col items-center gap-1"
                          >
                            <div className="flex h-7 w-full items-end rounded-sm bg-white/[0.04]">
                              <div
                                className={`w-full rounded-sm ${bar.tone}`}
                                style={{ height: bar.height }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-[#090516]/75 px-3.5 py-2.5">
                        <div className="min-w-0">
                          <p dir="ltr" className="truncate font-mono text-xs font-medium text-white">
                            /llms.txt
                          </p>
                          <p className="truncate text-[11px] text-zinc-400">
                            {t.hero.gapLlmsDesc}
                          </p>
                        </div>
                        <StatusPill status="FAIL" score="0.0" />
                      </div>

                      <div className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-[#090516]/75 px-3.5 py-2.5">
                        <div className="min-w-0">
                          <p className="truncate text-xs font-medium text-white">
                            <span className="font-mono">SoftwareApplication</span>{" "}
                            JSON-LD
                          </p>
                          <p className="truncate text-[11px] text-zinc-400">
                            {t.hero.gapSchemaDesc}
                          </p>
                        </div>
                        <StatusPill status="WARN" score="0.5" />
                      </div>

                      <div className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-[#090516]/75 px-3.5 py-2.5">
                        <div className="min-w-0">
                          <p className="truncate text-xs font-medium text-white">
                            FAQ &amp; Trust Signals
                          </p>
                          <p className="truncate text-[11px] text-zinc-400">
                            {t.hero.gapFaqDesc}
                          </p>
                        </div>
                        <StatusPill status="WARN" score="0.5" />
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "checks" && (
                  <div className="space-y-2 rounded-xl border border-white/[0.08] bg-[#090516]/90 p-3.5">
                    <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
                      <span className="font-mono text-[11px] text-zinc-300">
                        {t.hero.tabs.checks}
                      </span>
                      <span dir="ltr" className="font-mono text-[11px] text-violet-300">
                        7 PASS • 2 WARN • 1 FAIL
                      </span>
                    </div>
                    <div className="space-y-1.5 text-xs">
                      {[
                        { name: t.checklist.checkpoints[0].title, s: "PASS" as const, sc: "1.0" },
                        { name: t.checklist.checkpoints[1].title, s: "FAIL" as const, sc: "0.0" },
                        { name: t.checklist.checkpoints[2].title, s: "PASS" as const, sc: "1.0" },
                        { name: t.checklist.checkpoints[3].title, s: "WARN" as const, sc: "0.5" },
                        { name: t.checklist.checkpoints[4].title, s: "PASS" as const, sc: "1.0" },
                        { name: t.checklist.checkpoints[7].title, s: "WARN" as const, sc: "0.5" },
                      ].map((row) => (
                        <div
                          key={row.name}
                          className="flex items-center justify-between gap-2 rounded-lg bg-white/[0.03] px-2.5 py-1.5"
                        >
                          <span className="truncate text-zinc-300">{row.name}</span>
                          <StatusPill status={row.s} score={row.sc} />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "schema" && (
                  <div className="rounded-xl border border-white/[0.08] bg-[#090516]/90 p-3.5">
                    <div className="flex items-center justify-between pb-2">
                      <span className="font-mono text-[11px] text-violet-300">
                        SoftwareApplication JSON-LD
                      </span>
                      <ShieldAlert className="h-3.5 w-3.5 text-amber-400" />
                    </div>
                    <pre
                      dir="ltr"
                      className="overflow-x-auto rounded-lg border border-white/[0.06] bg-black/40 p-3 font-mono text-[11px] leading-relaxed text-zinc-300"
                    >
{`{
  "@type": "SoftwareApplication",
  "applicationCategory": "BusinessApplication",
  "offers": {
    "@type": "AggregateOffer",
    "priceCurrency": "USD",
    "lowPrice": "29"
  }
}`}
                    </pre>
                  </div>
                )}

                {activeTab === "llms" && (
                  <div className="rounded-xl border border-white/[0.08] bg-[#090516]/90 p-3.5">
                    <div className="flex items-center justify-between pb-2">
                      <span dir="ltr" className="font-mono text-[11px] text-violet-300">
                        GET /llms.txt → 404
                      </span>
                      <StatusPill status="FAIL" score="0.0" />
                    </div>
                    <pre
                      dir="ltr"
                      className="overflow-x-auto rounded-lg border border-white/[0.06] bg-black/40 p-3 font-mono text-[11px] leading-relaxed text-zinc-300"
                    >
{`# Proposed /llms.txt
> Testimonial & social proof SaaS.
- [Pricing](/pricing): Starter & Pro tiers
- [Features](/features): Forms, Walls, Widgets`}
                    </pre>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
