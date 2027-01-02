"use client";

import { useState } from "react";
import { ArrowRight, Check, Copy, Globe, MessageCircle } from "lucide-react";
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
      const w = window as unknown as { gtag?: (...args: unknown[]) => void };
      w.gtag?.("event", "copy_code", {
        code: AFFILIATE_CODE,
        target_url: targetUrl,
      });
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
    <div className={`space-y-2.5 ${className}`}>
      <div className="flex items-center gap-2">
        <a
          href={targetUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleCopyAndGo}
          className={`flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 font-extrabold text-white shadow-sm transition hover:bg-emerald-700 active:scale-[0.99] cursor-pointer ${padding}`}
        >
          <span>{copied ? `কোড কপিড! ওপেন হচ্ছে...` : label}</span>
          <ArrowRight className="h-4 w-4 shrink-0" />
        </a>

        <button
          type="button"
          onClick={handleCopyOnly}
          title={`কোড ${AFFILIATE_CODE} কপি করুন`}
          className={`shrink-0 inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-soft)] font-bold text-[var(--text-primary)] transition hover:border-emerald-600 cursor-pointer ${padding}`}
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-emerald-600" />
              <span className="text-emerald-600">কপিড</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4 opacity-75" />
              <span className="font-mono">{AFFILIATE_CODE}</span>
            </>
          )}
        </button>
      </div>

      <a
        href={buildWhatsAppUrl(
          DEFAULT_WHATSAPP_NUMBER,
          `হাই! আমি ${AFFILIATE_CODE} কোড দিয়ে সর্বোচ্চ ছাড়, ৬০/৪০ কিস্তি ও অফার লিংকটি সেভ রাখতে চাই।`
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
        className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#25D366]/50 bg-[#25D366]/12 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-emerald-900 [html[data-theme='dark']_&]:text-emerald-300 transition hover:bg-[#25D366]/20"
      >
        <MessageCircle className="h-4 w-4 text-[#25D366] fill-current shrink-0" />
        <span>WhatsApp-এ হেল্প, কিস্তি বা অফার সেভ করুন</span>
      </a>

      {showBrowserWarning && (
        <p className="flex items-start gap-1.5 text-[11px] leading-relaxed text-[var(--text-muted)]">
          <Globe className="h-3.5 w-3.5 shrink-0 mt-0.5 text-emerald-600" />
          <span>
            চেকআউটে ২–৩ সেকেন্ডেই <strong className="font-mono text-[var(--text-primary)]">{AFFILIATE_CODE}</strong> অটো বসবে। অন্য ডিভাইস/ট্যাবে খুললে <strong>রেফারেল কোড</strong> বক্সে <strong className="font-mono text-[var(--text-primary)]">{AFFILIATE_CODE}</strong> দিন।
          </span>
        </p>
      )}
    </div>
  );
}
