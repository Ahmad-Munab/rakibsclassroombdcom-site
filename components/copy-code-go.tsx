"use client";

import { useState } from "react";
import { ArrowRight, Check, Copy, ExternalLink, Globe } from "lucide-react";
import { AFFILIATE_CODE, ensureRefLink } from "@/lib/affiliate-config";

interface CopyCodeGoProps {
  href?: string;
  label?: string;
  size?: "sm" | "md" | "lg";
  showBrowserWarning?: boolean;
  className?: string;
}

export function CopyCodeGo({
  href,
  label = `কোড (${AFFILIATE_CODE}) কপি করে ভর্তি হোন`,
  size = "md",
  showBrowserWarning = true,
  className = "",
}: CopyCodeGoProps) {
  const [copied, setCopied] = useState(false);
  const targetUrl = ensureRefLink(href);

  const handleCopyOnly = async () => {
    try {
      await navigator.clipboard.writeText(AFFILIATE_CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore
    }
  };

  const handleCopyAndGo = async () => {
    try {
      await navigator.clipboard.writeText(AFFILIATE_CODE);
      setCopied(true);
    } catch {
      // ignore
    }
    window.open(targetUrl, "_blank", "noopener,noreferrer");
  };

  const padding =
    size === "lg"
      ? "px-6 py-3.5 text-sm"
      : size === "sm"
        ? "px-3.5 py-2 text-xs"
        : "px-5 py-3 text-sm";

  return (
    <div className={`space-y-3 ${className}`}>
      {/* Self-serve direct-conversion advantage strip */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3 py-2 text-[11px] sm:text-xs font-semibold text-emerald-700 dark:text-emerald-300">
        <span className="inline-flex items-center gap-1">
          <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
          লিংকে ক্লিক করলেই <strong className="font-mono">{AFFILIATE_CODE}</strong> অটো-অ্যাপ্লাই হবে
        </span>
        <span className="opacity-40 hidden sm:inline">•</span>
        <span>EARLYBIRD + Ex-ACS ছাড়ের সাথে অতিরিক্ত ৳১৫০–৳২০০ ইনস্ট্যান্ট বোনাস</span>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={handleCopyAndGo}
          className={`inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 font-bold text-white shadow-lg shadow-green-600/20 transition hover:bg-green-700 active:scale-[0.98] cursor-pointer ${padding}`}
        >
          <span>{copied ? `কোড কপি হয়েছে! ব্রাউজারে ওপেন হচ্ছে...` : label}</span>
          <ArrowRight className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={handleCopyOnly}
          className={`inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-soft)] font-bold text-[var(--text-primary)] transition hover:border-[var(--rc-blue)] cursor-pointer ${padding}`}
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-emerald-500" />
              <span className="text-emerald-500">কপি হয়েছে: {AFFILIATE_CODE}</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4 opacity-80" />
              <span className="font-mono">{AFFILIATE_CODE}</span>
            </>
          )}
        </button>

        <a
          href={targetUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--rc-blue)] hover:underline"
        >
          <span>সরাসরি লিংক</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      {showBrowserWarning && (
        <p className="flex items-start gap-2 rounded-xl border border-amber-500/25 bg-amber-500/10 px-3 py-2 text-xs leading-relaxed text-amber-200 dark:text-amber-200 [html[data-theme='light']_&]:text-amber-900">
          <Globe className="h-4 w-4 shrink-0 mt-0.5 text-amber-400 [html[data-theme='light']_&]:text-amber-600" />
          <span>
            <strong>গুরুত্বপূর্ণ:</strong> ডিসকাউন্ট পেতে{" "}
            <strong>মোবাইল অ্যাপে নয়</strong>, সরাসরি Chrome/Safari ব্রাউজারেই এই
            লিংকে ঢুকে লগইন করে পেমেন্ট সম্পন্ন করুন। ভর্তি হওয়ার পর অ্যাপে ক্লাস
            করতে পারবেন।
          </span>
        </p>
      )}
    </div>
  );
}
