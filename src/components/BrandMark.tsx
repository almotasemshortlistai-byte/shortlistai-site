"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import logoMark from "../../public/logo-mark.png";

export function BrandMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <Image
      src={logoMark}
      alt=""
      aria-hidden="true"
      className={`shrink-0 object-contain drop-shadow-[0_0_12px_rgba(167,139,250,0.45)] ${className}`}
    />
  );
}

export function EyebrowBadge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1 font-mono text-[11px] font-medium tracking-wide text-violet-200/90 backdrop-blur-sm">
      <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
      {children}
    </span>
  );
}

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StatusPill({
  status,
  score,
}: {
  status: "PASS" | "WARN" | "FAIL";
  score?: string;
}) {
  const styles = {
    PASS: "border-emerald-500/35 bg-emerald-500/12 text-emerald-400",
    WARN: "border-amber-500/35 bg-amber-500/12 text-amber-400",
    FAIL: "border-red-500/35 bg-red-500/12 text-red-400",
  }[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-tight ${styles}`}
    >
      <span>{status}</span>
      {score !== undefined && <span className="opacity-85">{score}</span>}
    </span>
  );
}
