"use client";

import { useState } from "react";
import { ArrowRight, Check, Copy, ExternalLink, Globe, MessageCircle } from "lucide-react";
import {
  AFFILIATE_CODE,
  DEFAULT_WHATSAPP_NUMBER,
  ensureRefLink,
} from "@/lib/affiliate-config";
import { buildWhatsAppUrl } from "@/lib/utils";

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

  const handleCopyAndGo = () => {
    try {
      const w = window as unknown as { gtag?: (...args: unknown[]) => void };
      w.gtag?.("event", "enroll_click", {
        code: AFFILIATE_CODE,
        target_url: targetUrl,
      });
      if (navigator.clipboard?.writeText) {
        void navigator.clipboard.writeText(AFFILIATE_CODE).catch(() => {});
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore
    }
  };

  const padding =
    size === "lg"
      ? "px-6 py-3.5 text-sm"
      : size === "sm"
        ? "px-3.5 py-2 text-xs"
        : "px-5 py-3 text-sm";

  return (
    <div className={`space-y-3 ${className}`}>
      {/* Highlighted Self-serve direct-conversion advantage strip with rotating light beam */}
      <div className="rc-beam-wrap rounded-2xl shadow-md shadow-blue-600/10">
        <div className="relative z-10 flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-[calc(1rem-2px)] bg-gradient-to-r from-emerald-50 via-[var(--bg-card)] to-sky-50 [html[data-theme='dark']_&]:from-[#07261c] [html[data-theme='dark']_&]:via-[#111827] [html[data-theme='dark']_&]:to-[#091c30] px-3.5 py-2.5 text-[11px] sm:text-xs font-extrabold text-emerald-800 [html[data-theme='dark']_&]:text-emerald-300">
          <span className="inline-flex items-center gap-1.5">
            <Check className="h-4 w-4 shrink-0 text-emerald-500" />
            লিংকে ক্লিক করলেই{" "}
            <strong className="font-mono text-[#1d4ed8] [html[data-theme='dark']_&]:text-sky-300">
              {AFFILIATE_CODE}
            </strong>{" "}
            অটো-অ্যাপ্লাই হবে
          </span>
          <span className="opacity-40 hidden sm:inline">•</span>
          <span className="text-[var(--text-primary)]">
            অফিশিয়াল ছাড়ের সাথে অতিরিক্ত{" "}
            <strong className="text-emerald-600 [html[data-theme='dark']_&]:text-emerald-400">
              ৳২০০–৳৫০০ পর্যন্ত ইনস্ট্যান্ট পার্টনার ছাড়!
            </strong>
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <div className="rc-beam-wrap rounded-xl shadow-lg shadow-emerald-600/25">
          <a
            href={targetUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleCopyAndGo}
            className={`relative z-10 inline-flex items-center justify-center gap-2 rounded-[calc(0.75rem-2px)] bg-gradient-to-r from-emerald-600 to-green-600 font-extrabold text-white transition hover:from-emerald-700 hover:to-green-700 active:scale-[0.98] cursor-pointer ${padding}`}
          >
            <span>{copied ? `কোড কপি হয়েছে! ব্রাউজারে ওপেন হচ্ছে...` : label}</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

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
          href={buildWhatsAppUrl(
            DEFAULT_WHATSAPP_NUMBER,
            `আসসালামু আলাইকুম! আমি ${AFFILIATE_CODE} কোড দিয়ে সর্বোচ্চ এক্সট্রা ডিসকাউন্ট ও ৫০% কিস্তিতে ভর্তি হতে চাই।`
          )}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            try {
              const w = window as unknown as { gtag?: (...args: unknown[]) => void };
              w.gtag?.("event", "whatsapp_extra_discount_click", {
                code: AFFILIATE_CODE,
                target_url: targetUrl,
              });
            } catch {
              // ignore
            }
          }}
          className={`inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#25D366] font-extrabold text-[#052e16] shadow-md shadow-emerald-600/20 transition hover:opacity-95 ${padding}`}
        >
          <MessageCircle className="h-4 w-4 fill-current shrink-0" />
          <span>এক্সট্রা ছাড়ের জন্য WhatsApp</span>
        </a>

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
            <strong>গুরুত্বপূর্ণ:</strong> সর্বোচ্চ ডিসকাউন্ট পেতে{" "}
            <strong>মোবাইল অ্যাপে নয়</strong>, সরাসরি Chrome/Safari ব্রাউজারেই এই
            লিংকে ঢুকে পেমেন্ট সম্পন্ন করুন। পেমেন্ট বা কিস্তিতে কোনো সমস্যা হলে অন্য
            হেল্পলাইন নয়—সরাসরি আমাদের <strong>WhatsApp</strong> বাটনে মেসেজ দিন!
          </span>
        </p>
      )}
    </div>
  );
}
