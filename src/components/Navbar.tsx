"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { BrandMark } from "./BrandMark";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Navbar({ onOpenAudit }: { onOpenAudit: () => void }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t } = useLanguage();

  const navLinks = [
    { label: t.nav.howItWorks, href: "#how-it-works" },
    { label: t.nav.sampleAudit, href: "#sample-audit" },
    { label: t.nav.checklist, href: "#checklist" },
    { label: t.nav.deliverables, href: "#deliverables" },
    { label: t.nav.pricing, href: "#pricing" },
    { label: t.nav.faq, href: "#faq" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#06030F]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="flex shrink-0 items-center gap-2.5 text-white transition-opacity hover:opacity-90"
        >
          <BrandMark className="h-8 w-8" />
          <span className="text-[17px] font-bold tracking-tight">
            Shortlist <span className="text-violet-300">AI</span>
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-6 xl:gap-7 lg:flex"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-zinc-300 transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <LanguageSwitcher compact align="end" />

          <button
            type="button"
            onClick={onOpenAudit}
            className="hidden whitespace-nowrap rounded-full border border-white/25 bg-white/[0.03] px-4 py-2 text-xs font-semibold tracking-wide text-white transition-all hover:border-violet-300/60 hover:bg-violet-500/15 sm:inline-flex"
          >
            {t.nav.cta}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-200 transition-colors hover:bg-white/10 lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/[0.08] bg-[#080414]/95 px-4 py-4 backdrop-blur-xl lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/[0.05] hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAudit();
              }}
              className="mt-1 inline-flex items-center justify-center rounded-full border border-white/25 bg-white/[0.06] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-violet-400/60"
            >
              {t.nav.cta}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
