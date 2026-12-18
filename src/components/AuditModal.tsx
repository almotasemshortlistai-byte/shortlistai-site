"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Loader2, X } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import {
  submitAudit,
  type AuditPackageOption,
  type AuditSubmissionResult,
} from "@/lib/submitAudit";

const PACKAGE_KEYS: AuditPackageOption[] = [
  "Free 2-Gap Teaser Audit ($0)",
  "Quick Fix Pack ($50)",
  "Full Implementation ($200)",
];

function isValidWebsiteUrl(input: string): boolean {
  const trimmed = input.trim();
  if (!trimmed) return false;
  const candidate = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    return parsed.hostname.includes(".");
  } catch {
    return false;
  }
}

export function AuditModal({
  isOpen,
  packageOption,
  onPackageChange,
  onClose,
}: {
  isOpen: boolean;
  packageOption: AuditPackageOption;
  onPackageChange: (pkg: AuditPackageOption) => void;
  onClose: () => void;
}) {
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<AuditSubmissionResult | null>(null);
  const { t, dir } = useLanguage();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const resetAndClose = () => {
    setErrorMsg(null);
    setResult(null);
    onClose();
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMsg(null);

    if (!isValidWebsiteUrl(websiteUrl)) {
      setErrorMsg(t.modal.invalidUrl);
      return;
    }

    const emailTrimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      setErrorMsg(t.modal.invalidEmail);
      return;
    }

    setSubmitting(true);
    try {
      const normalizedUrl = /^https?:\/\//i.test(websiteUrl.trim())
        ? websiteUrl.trim()
        : `https://${websiteUrl.trim()}`;

      const res = await submitAudit({
        websiteUrl: normalizedUrl,
        email: emailTrimmed,
        packageOption,
        note: note.trim() || undefined,
      });
      setResult(res);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Something went wrong while submitting."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const selectedIdx = Math.max(0, PACKAGE_KEYS.indexOf(packageOption));
  const selectedLabel = t.modal.packages[selectedIdx];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="audit-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        aria-hidden="true"
        onClick={resetAndClose}
        className="fixed inset-0 bg-[#04020A]/80 backdrop-blur-md"
      />

      <div className="glass-card relative z-10 w-full max-w-lg rounded-2xl p-6 shadow-[0_30px_90px_-15px_rgba(139,92,246,0.45)] sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-violet-300">
              {t.modal.eyebrow}
            </span>
            <h2
              id="audit-modal-title"
              className="mt-1 text-xl font-bold tracking-tight text-white"
            >
              {t.modal.title}
            </h2>
          </div>

          <button
            type="button"
            aria-label="Close modal"
            onClick={resetAndClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {result ? (
          <div className="mt-6 rounded-xl border border-violet-400/35 bg-violet-500/10 p-5">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
              <div>
                <p className="text-sm font-semibold text-white">
                  {result.preview
                    ? t.modal.simulatedTitle
                    : t.modal.requestedTitle}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#B4B0C8]">
                  {result.message}
                </p>
                <p className="mt-3 font-mono text-xs text-violet-200">
                  {t.modal.selectedLabel} {selectedLabel}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={resetAndClose}
              className="mt-5 w-full rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#080414] transition-colors hover:bg-violet-100"
            >
              {t.modal.doneBtn}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
            <div>
              <label
                htmlFor="audit-website-url"
                className="block text-xs font-medium text-zinc-300"
              >
                {t.modal.urlLabel} <span className="text-violet-300">*</span>
              </label>
              <input
                id="audit-website-url"
                type="url"
                dir="ltr"
                required
                placeholder="https://your-saas.com"
                value={websiteUrl}
                onChange={(e) => setWebsiteUrl(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#070412] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-violet-400"
              />
            </div>

            <div>
              <label
                htmlFor="audit-work-email"
                className="block text-xs font-medium text-zinc-300"
              >
                {t.modal.emailLabel} <span className="text-violet-300">*</span>
              </label>
              <input
                id="audit-work-email"
                type="email"
                dir="ltr"
                required
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#070412] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-violet-400"
              />
            </div>

            <div>
              <label
                htmlFor="audit-package-option"
                className="block text-xs font-medium text-zinc-300"
              >
                {t.modal.packageLabel}
              </label>
              <select
                id="audit-package-option"
                value={packageOption}
                onChange={(e) =>
                  onPackageChange(e.target.value as AuditPackageOption)
                }
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#070412] px-3.5 py-2.5 text-sm text-white outline-none transition-colors focus:border-violet-400"
              >
                {PACKAGE_KEYS.map((key, idx) => (
                  <option key={key} value={key} className="bg-[#0B0718]">
                    {t.modal.packages[idx]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="audit-note"
                className="block text-xs font-medium text-zinc-300"
              >
                {t.modal.noteLabel}
              </label>
              <textarea
                id="audit-note"
                rows={3}
                placeholder={t.modal.notePlaceholder}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="mt-1.5 w-full resize-none rounded-xl border border-white/15 bg-[#070412] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-violet-400"
              />
            </div>

            {errorMsg && (
              <p className="rounded-xl border border-red-500/35 bg-red-500/10 px-3.5 py-2 text-xs text-red-300">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C4B5FD] via-[#A78BFA] to-[#8B5CF6] px-6 py-3 text-sm font-semibold text-[#080414] shadow-[0_0_24px_rgba(139,92,246,0.4)] transition-all hover:brightness-110 disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>{t.modal.submittingBtn}</span>
                </>
              ) : (
                <>
                  <span>{t.modal.submitBtn}</span>
                  <ArrowRight className={`h-4 w-4 ${dir === "rtl" ? "rotate-180" : ""}`} />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
