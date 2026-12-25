"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowRight,
  Check,
  Copy,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import {
  AFFILIATE_CODE,
  DEFAULT_WHATSAPP_NUMBER,
} from "@/lib/affiliate-config";
import { buildWhatsAppUrl } from "@/lib/utils";

const BATCH_OPTIONS = [
  { label: "Class 6–8", href: "/courses?category=class-6-8" },
  { label: "Class 9–10", href: "/courses?category=class-9" },
  { label: "SSC 27", href: "/courses?category=ssc-27" },
  { label: "HSC 28", href: "/courses?category=hsc-28" },
] as const;

const POPUP_TEACHERS = [
  {
    name: "রাকিব ভাইয়া",
    meta: "BUET CSE · Rakib's Classroom",
    imageUrl:
      "https://assets.codervai.com/cdn-cgi/image/width=600,quality=85,fit=scale-down,format=auto,onerror=redirect/teachers/1785781105101-cropped-image.webp",
  },
  {
    name: "অভি দত্ত তুষার",
    meta: "BUET · Higher Math Legend",
    imageUrl:
      "https://assets.codervai.com/cdn-cgi/image/width=600,quality=85,fit=scale-down,format=auto,onerror=redirect/teachers/1789486025697-cropped-image.webp",
  },
  {
    name: "আবিদা পারভীন আপু",
    meta: "ঢাবি · বাংলা ব্যঞ্জন ৫.০",
    imageUrl:
      "https://assets.codervai.com/courses/1794843637610-Abida_Course_thum-02.webp",
  },
  {
    name: "সঞ্জয় দাদা",
    meta: "BUET · Chemistry Panel",
    imageUrl:
      "https://assets.codervai.com/cdn-cgi/image/width=600,quality=85,fit=scale-down,format=auto,onerror=redirect/teachers/1785781376675-cropped-image.webp",
  },
];

const STORAGE_KEY = "rc_offer_popup_seen_v3";

export function WelcomeOfferPopup() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [selectedBatch, setSelectedBatch] = useState<(typeof BATCH_OPTIONS)[number]>(
    BATCH_OPTIONS[3]
  );
  const [teacherIdx, setTeacherIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (pathname?.startsWith("/admin")) return;
    setTeacherIdx(Math.floor(Math.random() * POPUP_TEACHERS.length));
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
    }, 3200);

    return () => clearTimeout(timer);
  }, [pathname]);

  if (!open) return null;

  const teacher = POPUP_TEACHERS[teacherIdx] || POPUP_TEACHERS[0];

  const trackEvent = (eventName: string, params?: Record<string, string>) => {
    try {
      const w = window as unknown as { gtag?: (...args: unknown[]) => void };
      w.gtag?.("event", eventName, params);
    } catch {
      // ignore
    }
  };

  const handleClose = () => setOpen(false);

  const handleWhatsAppConnect = () => {
    trackEvent("popup_whatsapp_lead", { batch: selectedBatch.label });
    const msg = `আসসালামু আলাইকুম! আমি ${selectedBatch.label} ব্যাচের স্টুডেন্ট। Rakib's Classroom-এর কোর্সে সর্বোচ্চ এক্সক্লুসিভ ডিসকাউন্ট (${AFFILIATE_CODE}) ও ৫০% কিস্তিতে ভর্তি হতে চাই।`;
    const url = buildWhatsAppUrl(DEFAULT_WHATSAPP_NUMBER, msg);
    window.open(url, "_blank", "noopener,noreferrer");
    setOpen(false);
  };

  const handleExploreClass = async () => {
    trackEvent("popup_class_explore", {
      batch: selectedBatch.label,
      code: AFFILIATE_CODE,
    });
    try {
      await navigator.clipboard.writeText(AFFILIATE_CODE);
      setCopied(true);
    } catch {
      // ignore
    }
    setOpen(false);
    router.push(selectedBatch.href);
  };

  const handleCopyCodeOnly = async () => {
    trackEvent("popup_copy_code", { code: AFFILIATE_CODE });
    try {
      await navigator.clipboard.writeText(AFFILIATE_CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="বিশেষ ডিসকাউন্ট অফার"
      onClick={handleClose}
    >
      <div
        className="rc-beam-wrap relative w-full max-w-[600px] rounded-[1.85rem] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative z-10 overflow-hidden rounded-[calc(1.85rem-2px)] bg-[var(--bg-card)] grid grid-cols-1 sm:grid-cols-[0.95fr_1.15fr]">
          {/* Close Button */}
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close offer popup"
            className="absolute right-3 top-3 z-30 inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-900/80 text-white hover:bg-slate-900 transition cursor-pointer shadow-lg"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Left/Top HUGE Full-Bleed Real Teacher Portrait */}
          <div className="relative h-52 sm:h-auto sm:min-h-[360px] bg-slate-900 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={teacher.imageUrl}
              alt={teacher.name}
              className="h-full w-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/25 to-transparent" />

            <div className="absolute top-3 left-3 z-10">
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-slate-950 shadow">
                <ShieldCheck className="h-3 w-3" />
                RCSAVE Official
              </span>
            </div>

            <div className="absolute inset-x-0 bottom-0 p-4 text-white z-10">
              <p className="text-base sm:text-lg font-black leading-tight drop-shadow">
                {teacher.name}
              </p>
              <p className="text-[11px] text-white/85 font-semibold">
                {teacher.meta}
              </p>
              <p className="mt-1.5 inline-block rounded-lg bg-emerald-500/90 px-2 py-0.5 text-[10px] font-black text-white shadow">
                🔥 সর্বোচ্চ ৳৩,২০০ পর্যন্ত ছাড় + ৫০% কিস্তি!
              </p>
            </div>
          </div>

          {/* Right Interactive WhatsApp-First Offer Panel */}
          <div className="p-4 sm:p-5 flex flex-col justify-center space-y-3.5">
            <div className="pr-7">
              <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-emerald-600 [html[data-theme='dark']_&]:text-emerald-400">
                <Sparkles className="h-3 w-3" />
                এক্সক্লুসিভ পার্টনার অফার
              </span>
              <h2 className="mt-0.5 text-base sm:text-lg font-black text-[var(--text-primary)] leading-snug">
                সর্বোচ্চ ছাড় ও কিস্তি লিংক নিতে ক্লাস সিলেক্ট করো!
              </h2>
            </div>

            {/* Promo Code Copy Strip */}
            <button
              type="button"
              onClick={handleCopyCodeOnly}
              className="w-full flex items-center justify-between rounded-xl border border-dashed border-[#1d4ed8]/45 bg-[#1d4ed8]/[0.07] px-3 py-2 text-xs transition hover:bg-[#1d4ed8]/12 cursor-pointer"
            >
              <span className="font-bold text-[var(--text-secondary)]">
                প্রোমো কোড:{" "}
                <strong className="font-mono text-sm text-[#1d4ed8] [html[data-theme='dark']_&]:text-sky-400">
                  {AFFILIATE_CODE}
                </strong>
              </span>
              <span className="inline-flex items-center gap-1 rounded-lg bg-[#1d4ed8] px-2 py-0.5 text-[10px] font-extrabold text-white">
                {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                {copied ? "কপিড" : "কপি"}
              </span>
            </button>

            {/* 4-Class Quick Selector */}
            <div className="grid grid-cols-2 gap-1.5">
              {BATCH_OPTIONS.map((batch) => {
                const active = selectedBatch.label === batch.label;
                return (
                  <button
                    key={batch.label}
                    type="button"
                    onClick={() => setSelectedBatch(batch)}
                    className={`rounded-xl py-2 px-2 text-xs font-extrabold transition cursor-pointer ${
                      active
                        ? "bg-[#1d4ed8] text-white shadow-sm"
                        : "border border-[var(--border-subtle)] bg-[var(--bg-soft)] text-[var(--text-secondary)] hover:border-[#1d4ed8]"
                    }`}
                  >
                    {batch.label}
                  </button>
                );
              })}
            </div>

            {/* PRIMARY WhatsApp-First CTA with Rotating Gold Light Beam */}
            <div className="rc-beam-wrap-gold rounded-xl shadow-lg shadow-emerald-600/25">
              <button
                type="button"
                onClick={handleWhatsAppConnect}
                className="relative z-10 w-full inline-flex items-center justify-center gap-2 rounded-[calc(0.75rem-2px)] bg-[#25D366] px-3.5 py-3 text-xs sm:text-sm font-black text-[#052e16] hover:opacity-95 active:scale-[0.99] transition cursor-pointer"
              >
                <MessageCircle className="h-4 w-4 fill-current shrink-0" />
                <span>WhatsApp-এ সর্বোচ্চ ছাড়ের লিংক নিন</span>
              </button>
            </div>

            {/* Secondary CTA: Explore our classwise page */}
            <button
              type="button"
              onClick={handleExploreClass}
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-soft)] px-3.5 py-2 text-xs font-extrabold text-[var(--text-primary)] hover:border-[#1d4ed8] transition cursor-pointer"
            >
              <span>{selectedBatch.label} সব কোর্স ও অফার দেখো</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
