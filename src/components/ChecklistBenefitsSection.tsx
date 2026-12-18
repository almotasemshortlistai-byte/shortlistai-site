"use client";

import { useState } from "react";
import {
  Braces,
  Check,
  ChevronDown,
  Code2,
  Copy,
  FileText,
  Rocket,
  ShieldCheck,
  Sparkles,
  Tag,
} from "lucide-react";
import { DELIVERABLE_TABS, SAMPLE_AUDIT_CHECKLIST } from "@/data/auditData";
import { useLanguage } from "@/i18n/LanguageContext";
import { EyebrowBadge, Reveal, StatusPill } from "./BrandMark";

const BENEFIT_ICONS = [Sparkles, Code2, Tag, Braces, ShieldCheck, Rocket];

export function ChecklistBenefitsSection() {
  const [checklistExpanded, setChecklistExpanded] = useState(false);
  const [activeTabId, setActiveTabId] = useState<"llms" | "software" | "faq">(
    "llms"
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const { t } = useLanguage();

  const activeTab =
    DELIVERABLE_TABS.find((tab) => tab.id === activeTabId) ??
    DELIVERABLE_TABS[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeTab.code);
      setCopiedId(activeTab.id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard API may be unavailable
    }
  };

  return (
    <section
      id="checklist"
      className="relative bg-[#06030F] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <EyebrowBadge>{t.checklist.eyebrow}</EyebrowBadge>
          <h2 className="mt-4 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {t.checklist.titlePrefix}{" "}
            <span className="text-violet-300">
              {t.checklist.titleHighlight}
            </span>
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.checklist.benefits.map((benefit, idx) => {
            const Icon = BENEFIT_ICONS[idx % BENEFIT_ICONS.length];
            const featured = idx === 0;
            return (
              <Reveal key={idx} delay={idx * 0.04}>
                <div
                  className={`flex h-full flex-col justify-between rounded-2xl p-6 transition-all ${
                    featured
                      ? "benefit-card-featured"
                      : "glass-card hover:border-violet-400/35"
                  }`}
                >
                  <div>
                    <div
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${
                        featured
                          ? "border-white/30 bg-white/15 text-white"
                          : "border-white/10 bg-white/[0.04] text-violet-300"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-white">
                      {benefit.title}
                    </h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        featured ? "text-violet-100/90" : "text-[#B4B0C8]"
                      }`}
                    >
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Collapsible 10-Point B2A Checklist Table */}
        <Reveal delay={0.12} className="mt-12">
          <div className="glass-card overflow-hidden rounded-2xl">
            <button
              type="button"
              onClick={() => setChecklistExpanded((prev) => !prev)}
              aria-expanded={checklistExpanded}
              className="flex w-full flex-wrap items-center justify-between gap-4 px-6 py-5 text-start transition-colors hover:bg-white/[0.02]"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-violet-300">
                    {t.checklist.tableBadge}
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-zinc-300">
                    {t.checklist.tableSample}
                  </span>
                </div>
                <p className="mt-1 text-sm text-[#B4B0C8]">
                  {t.checklist.tableSummaryPrefix}{" "}
                  <span dir="ltr" className="font-semibold text-white">
                    8.0 / 10
                  </span>{" "}
                  — {t.checklist.tableSummaryDetails}
                </p>
              </div>

              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-white">
                <span>
                  {checklistExpanded ? t.checklist.hideBtn : t.checklist.showBtn}
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-violet-300 transition-transform duration-200 ${
                    checklistExpanded ? "rotate-180" : ""
                  }`}
                />
              </span>
            </button>

            {checklistExpanded && (
              <div className="border-t border-white/[0.08] px-4 py-4 sm:px-6">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[640px] text-start text-sm">
                    <thead>
                      <tr className="border-b border-white/[0.08] font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                        <th className="py-3 pe-4">#</th>
                        <th className="py-3 pe-4">{t.checklist.colCheckpoint}</th>
                        <th className="py-3 pe-4">{t.checklist.colCategory}</th>
                        <th className="py-3 pe-4">{t.checklist.colStatus}</th>
                        <th className="py-3">{t.checklist.colSignal}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.06]">
                      {SAMPLE_AUDIT_CHECKLIST.map((item, idx) => {
                        const localized = t.checklist.checkpoints[idx];
                        return (
                          <tr
                            key={item.id}
                            className="transition-colors hover:bg-white/[0.02]"
                          >
                            <td className="py-3.5 pe-4 font-mono text-xs text-zinc-500">
                              {String(item.id).padStart(2, "0")}
                            </td>
                            <td className="py-3.5 pe-4 font-medium text-white">
                              {localized.title}
                            </td>
                            <td className="py-3.5 pe-4 font-mono text-xs text-zinc-400">
                              {localized.category}
                            </td>
                            <td className="py-3.5 pe-4">
                              <StatusPill
                                status={item.status}
                                score={item.score}
                              />
                            </td>
                            <td className="py-3.5 text-xs leading-relaxed text-[#B4B0C8]">
                              {localized.finding}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </Reveal>

        {/* Interactive 3-Tab Code Preview Card */}
        <Reveal delay={0.16} className="mt-10">
          <div
            id="deliverables-code"
            className="glass-card overflow-hidden rounded-2xl p-5 sm:p-6"
          >
            <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-4 md:flex-row md:items-center">
              <div>
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-violet-300" />
                  <h3 className="text-base font-bold text-white sm:text-lg">
                    {t.checklist.codeTitle}
                  </h3>
                </div>
                <p className="mt-1 text-xs text-[#B4B0C8] sm:text-sm">
                  {t.checklist.tabDescriptions[activeTab.id]}
                </p>
              </div>

              <div
                dir="ltr"
                className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#090516] p-1"
              >
                {DELIVERABLE_TABS.map((tab) => {
                  const active = tab.id === activeTab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTabId(tab.id)}
                      className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-all ${
                        active
                          ? "bg-violet-500/25 text-white ring-1 ring-violet-400/50"
                          : "text-zinc-400 hover:text-zinc-200"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              dir="ltr"
              className="mt-4 overflow-hidden rounded-xl border border-white/[0.08] bg-[#05020C]"
            >
              <div className="flex items-center justify-between border-b border-white/[0.07] bg-white/[0.02] px-4 py-2.5">
                <span className="font-mono text-xs text-zinc-400">
                  {activeTab.filename}
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-200 transition-colors hover:border-violet-400/50 hover:text-white"
                >
                  {copiedId === activeTab.id ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>{t.checklist.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-violet-300" />
                      <span>{t.checklist.copy}</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-zinc-200">
                <code>{activeTab.code}</code>
              </pre>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
