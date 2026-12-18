"use client";

import { Bot, Braces, FileText, Globe, Search, Sparkles } from "lucide-react";
import { ECOSYSTEM_STANDARDS } from "@/data/auditData";
import { useLanguage } from "@/i18n/LanguageContext";

const ICONS = [Bot, Sparkles, Search, Globe, Braces, FileText];

export function EcosystemStrip() {
  const { t } = useLanguage();

  return (
    <section
      id="how-it-works"
      className="border-y border-white/[0.06] bg-[#080414]/90 py-10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-medium tracking-wide text-zinc-400">
          {t.ecosystem.label}
        </p>

        <div
          dir="ltr"
          className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6"
        >
          {ECOSYSTEM_STANDARDS.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div
                key={item.name}
                className="flex items-center justify-center gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2.5 text-zinc-300 transition-colors hover:border-white/15 hover:text-white"
              >
                <Icon className="h-4 w-4 shrink-0 text-zinc-400" />
                <span className="font-mono text-xs font-medium tracking-tight">
                  {item.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
