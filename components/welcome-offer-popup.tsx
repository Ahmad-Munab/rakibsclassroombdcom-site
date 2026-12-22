"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Check, Copy, MessageCircle, ShieldCheck, Sparkles, X } from "lucide-react";
import {
  AFFILIATE_CODE,
  DEFAULT_WHATSAPP_NUMBER,
  HOME_REF_LINK,
} from "@/lib/affiliate-config";
import { buildWhatsAppUrl } from "@/lib/utils";

const BATCH_OPTIONS = ["Class 6–8", "Class 9–10", "SSC 27", "HSC 28"] as const;
const STORAGE_KEY = "rc_offer_popup_seen_v1";

export function WelcomeOfferPopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [selectedBatch, setSelectedBatch] = useState<string>("HSC 28");
  const [studentName, setStudentName] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (pathname?.startsWith("/admin")) return;
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === "1") return;
    } catch {
      // ignore storage errors
    }

    const timer = setTimeout(() => {
      setOpen(true);
      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // ignore
      }
    }, 3500);

    return () => clearTimeout(timer);
  }, [pathname]);

  if (!open) return null;

  const handleClose = () => setOpen(false);

  const trackEvent = (eventName: string, params?: Record<string, string>) => {
    try {
      const w = window as unknown as { gtag?: (...args: unknown[]) => void };
      w.gtag?.("event", eventName, params);
    } catch {
      // ignore
    }
  };

  const handleCopyAndEnroll = async () => {
    trackEvent("popup_copy_enroll", { batch: selectedBatch, code: AFFILIATE_CODE });
    try {
      await navigator.clipboard.writeText(AFFILIATE_CODE);
      setCopied(true);
    } catch {
      // ignore
    }
    window.open(HOME_REF_LINK, "_blank", "noopener,noreferrer");
  };

  const handleWhatsAppConnect = (e: React.FormEvent) => {
    e.preventDefault();
    trackEvent("popup_whatsapp_lead", { batch: selectedBatch });
    const namePart = studentName.trim() ? `আমার নাম ${studentName.trim()}। ` : "";
    const msg = `আসসালামু আলাইকুম! ${namePart}আমি ${selectedBatch} ব্যাচের স্টুডেন্ট। Rakib's Classroom-এর কোর্সে ${AFFILIATE_CODE} কোড দিয়ে সর্বোচ্চ ডিসকাউন্ট (৳২০০ পর্যন্ত অতিরিক্ত ছাড় + ফ্রি ফর্মুলা শিট PDF) ও ভর্তির গাইডলাইন নিতে চাই।`;
    const url = buildWhatsAppUrl(DEFAULT_WHATSAPP_NUMBER, msg);
    window.open(url, "_blank", "noopener,noreferrer");
    setOpen(false);
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/65 backdrop-blur-sm p-3 sm:p-4 animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-label="বিশেষ ডিসকাউন্ট অফার"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-md overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-card)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Gradient Offer Banner */}
        <div className="relative bg-gradient-to-r from-[#0f172a] via-[#1d4ed8] to-[#059669] px-5 py-4 text-white">
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close offer popup"
            className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 border border-white/25 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider mb-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" />
            Official Partner · {AFFILIATE_CODE}
          </div>
          <h2 className="text-lg sm:text-xl font-black leading-snug pr-6">
            বিশেষ ডিসকাউন্ট অফার + ফ্রি বোনাস প্যাক!
          </h2>
          <p className="mt-1 text-xs text-white/85">
            ব্রাউজারে <strong className="font-mono text-amber-300">{AFFILIATE_CODE}</strong> কোড ব্যবহার করলেই <strong>৳১৫০–৳২০০ অতিরিক্ত ছাড়</strong> + ফ্রি ফর্মুলা শিট ও রুটিন PDF!
          </p>
        </div>

        {/* Body Form */}
        <form onSubmit={handleWhatsAppConnect} className="p-5 space-y-4">
          {/* Batch Selector */}
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--text-muted)] mb-2">
              তোমার ক্লাস / ব্যাচ সিলেক্ট করো:
            </p>
            <div className="grid grid-cols-4 gap-1.5">
              {BATCH_OPTIONS.map((batch) => {
                const active = selectedBatch === batch;
                return (
                  <button
                    key={batch}
                    type="button"
                    onClick={() => setSelectedBatch(batch)}
                    className={`rounded-xl py-2 px-1 text-[11px] font-extrabold transition cursor-pointer ${
                      active
                        ? "bg-[#1d4ed8] text-white shadow-sm"
                        : "border border-[var(--border-subtle)] bg-[var(--bg-soft)] text-[var(--text-secondary)] hover:border-[#1d4ed8]"
                    }`}
                  >
                    {batch}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Optional Student Name */}
          <div>
            <input
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="তোমার নাম (ঐচ্ছিক) — ফ্রি PDF ও ডিসকাউন্ট লিংকের জন্য"
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-soft)] px-3.5 py-2.5 text-xs sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#1d4ed8] focus:bg-[var(--bg-card)] focus:outline-none"
            />
          </div>

          {/* Primary WhatsApp CTA */}
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-xs sm:text-sm font-black text-[#052e16] shadow-lg shadow-emerald-600/20 hover:opacity-95 active:scale-[0.99] transition cursor-pointer"
          >
            <MessageCircle className="h-4 w-4 fill-current" />
            <span>WhatsApp-এ ডিসকাউন্ট ও ফ্রি গাইড নিন</span>
          </button>

          {/* Secondary 1-Click Direct Copy & Enroll */}
          <button
            type="button"
            onClick={handleCopyAndEnroll}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-soft)] px-4 py-2.5 text-xs font-extrabold text-[var(--text-primary)] hover:border-[#1d4ed8] transition cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-500" />
                <span className="text-emerald-600">কোড কপি হয়েছে! ব্রাউজার ওপেন হচ্ছে...</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>
                  <Sparkles className="inline h-3.5 w-3.5 text-amber-500 mr-1" />
                  কোড <span className="font-mono text-[#1d4ed8]">{AFFILIATE_CODE}</span> কপি করে সরাসরি ভর্তি হোন
                </span>
              </>
            )}
          </button>

          <p className="text-center text-[10px] text-[var(--text-muted)]">
            ১০০% ভেরিফায়েড অফিশিয়াল পার্টনার · ৫০%+৫০% কিস্তি সুবিধা চালু আছে
          </p>
        </form>
      </div>
    </div>
  );
}
