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
      <div className="flex flex-wrap items-center gap-2">
        <div className="rc-beam-wrap flex-1 min-w-[200px] rounded-xl shadow-md shadow-emerald-600/20">
          <a
            href={targetUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleCopyAndGo}
            className={`relative z-10 w-full inline-flex items-center justify-center gap-2 rounded-[calc(0.75rem-2px)] bg-gradient-to-r from-emerald-600 to-green-600 font-extrabold text-white transition hover:from-emerald-700 hover:to-green-700 active:scale-[0.98] cursor-pointer ${padding}`}
          >
            <span>{copied ? `কোড কপিড! ওপেন হচ্ছে...` : label}</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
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
              <span className="text-emerald-500">কপিড</span>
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
            `আসসালামু আলাইকুম! আমি ${AFFILIATE_CODE} কোড দিয়ে ভর্তি ও কিস্তি সম্পর্কে জানতে চাই।`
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
          className={`w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#25D366] font-extrabold text-[#052e16] shadow-sm transition hover:opacity-95 ${padding}`}
        >
          <MessageCircle className="h-4 w-4 fill-current shrink-0" />
          <span>WhatsApp-এ হেল্প / কিস্তি নিন</span>
        </a>
      </div>

      {showBrowserWarning && (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-[11px] leading-relaxed text-amber-900 [html[data-theme='dark']_&]:text-amber-200">
          <div className="flex items-start gap-1.5">
            <Globe className="h-3.5 w-3.5 shrink-0 mt-0.5 text-amber-600 [html[data-theme='dark']_&]:text-amber-400" />
            <span>
              <strong>অটো-ডিসকাউন্ট টিপস:</strong> চেকআউট পেজে ২–৩ সেকেন্ড অপেক্ষা
              করলেই <strong className="font-mono">{AFFILIATE_CODE}</strong> অটো বসে
              যাবে। অন্য ট্যাব/ডিভাইসে খুললে{" "}
              <strong>&quot;রেফারেল / অ্যাফিলিয়েট কোড&quot;</strong> বক্সে{" "}
              <strong className="font-mono">{AFFILIATE_CODE}</strong> বসিয়ে Apply দিন!
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
