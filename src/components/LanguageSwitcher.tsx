"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { LANGUAGES } from "@/i18n/types";

export function LanguageSwitcher({
  align = "end",
  compact = false,
}: {
  align?: "start" | "end";
  compact?: boolean;
}) {
  const { lang, languageInfo, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t.nav.languageLabel}
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-white"
      >
        <Globe className="h-3.5 w-3.5 text-violet-300" />
        <span className="font-mono text-[11px] font-semibold">
          {compact ? languageInfo.short : languageInfo.nativeName}
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-zinc-400 transition-transform duration-150 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={t.nav.languageLabel}
          className={`glass-card absolute z-50 mt-2 w-56 overflow-hidden rounded-2xl p-1.5 shadow-[0_20px_60px_-15px_rgba(6,3,15,0.95)] ${
            align === "end" ? "end-0" : "start-0"
          }`}
        >
          <div className="max-h-72 overflow-y-auto pr-0.5">
            {LANGUAGES.map((item) => {
              const selected = item.code === lang;
              return (
                <button
                  key={item.code}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    setLanguage(item.code);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-start text-xs transition-colors ${
                    selected
                      ? "bg-violet-500/25 text-white"
                      : "text-zinc-300 hover:bg-white/[0.06] hover:text-white"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="w-6 shrink-0 font-mono text-[10px] font-semibold text-violet-300">
                      {item.short}
                    </span>
                    <span className="truncate font-medium">
                      {item.nativeName}
                    </span>
                  </div>
                  {selected && (
                    <Check className="h-3.5 w-3.5 shrink-0 text-violet-300" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
