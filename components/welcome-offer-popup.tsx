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
    meta: "BUET CSE · Founder",
    imageUrl:
      "https://assets.codervai.com/cdn-cgi/image/width=400,quality=75,fit=scale-down,format=auto,onerror=redirect/teachers/1785781105101-cropped-image.webp",
  },
  {
    name: "অভি দাদা",
    meta: "BUET · Higher Math",
    imageUrl:
      "https://assets.codervai.com/cdn-cgi/image/width=400,quality=75,fit=scale-down,format=auto,onerror=redirect/teachers/1789486025697-cropped-image.webp",
  },
  {
    name: "সঞ্জয় দাদা",
    meta: "BUET · Chemistry",
    imageUrl:
      "https://assets.codervai.com/cdn-cgi/image/width=400,quality=75,fit=scale-down,format=auto,onerror=redirect/teachers/1785781376675-cropped-image.webp",
  },
  {
    name: "শুভ্র ভাইয়া",
    meta: "ShSMC · Biology",
    imageUrl:
      "https://assets.codervai.com/cdn-cgi/image/width=400,quality=75,fit=scale-down,format=auto,onerror=redirect/teachers/1785781349518-cropped-image.webp",
  },
  {
    name: "ওমর ফারুক",
    meta: "DU · Academic Panel",
    imageUrl:
      "https://assets.codervai.com/cdn-cgi/image/width=400,quality=75,fit=scale-down,format=auto,onerror=redirect/teachers/1785781227510-cropped-image.webp",
  },
  {
    name: "আবিদা পারভীন আপু",
    meta: "ঢাবি · বাংলা ব্যঞ্জন ৫.০",
    imageUrl:
      "https://assets.codervai.com/courses/1794843637610-Abida_Course_thum-02.webp",
  },
  {
    name: "টিনা আপু ও BGS প্যানেল",
    meta: "ঢাকা বিশ্ববিদ্যালয় · BGS",
    imageUrl:
      "https://assets.codervai.com/cdn-cgi/image/width=400,quality=75,fit=scale-down,format=auto,onerror=redirect/site/1787904923112-cropped-image.webp",
  },
  {
    name: "নাজমুস সাকিব",
    meta: "DU · Science Panel",
    imageUrl:
      "https://assets.codervai.com/cdn-cgi/image/width=400,quality=75,fit=scale-down,format=auto,onerror=redirect/teachers/1785781194514-cropped-image.webp",
  },
];

const STORAGE_KEY = "rc_offer_popup_seen_v2";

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
    }, 3500);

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

  const handleWhatsAppConnect = () => {
    trackEvent("popup_whatsapp_lead", { batch: selectedBatch.label });
    const msg = `আসসালামু আলাইকুম! আমি ${selectedBatch.label} ব্যাচের স্টুডেন্ট। Rakib's Classroom-এর কোর্স ভর্তি ও ${AFFILIATE_CODE} ডিসকাউন্ট নিয়ে সাহায্য প্রয়োজন।`;
    const url = buildWhatsAppUrl(DEFAULT_WHATSAPP_NUMBER, msg);
    window.open(url, "_blank", "noopener,noreferrer");
    setOpen(false);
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
      className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="বিশেষ ডিসকাউন্ট অফার"
      onClick={handleClose}
    >
      <div
        className="rc-beam-wrap relative w-full max-w-[540px] rounded-[1.75rem] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative z-10 overflow-hidden rounded-[calc(1.75rem-2px)] bg-[var(--bg-card)] grid grid-cols-1 sm:grid-cols-[0.82fr_1.18fr]">
          {/* Close Button */}
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close offer popup"
            className="absolute right-3 top-3 z-20 inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-900/75 text-white hover:bg-slate-900 transition cursor-pointer shadow"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Left/Top Real Official Teacher Visual Panel */}
          <div className="relative flex sm:flex-col items-center sm:justify-end gap-3.5 bg-gradient-to-br from-[#0f172a] via-[#1e3a8a] to-[#065f46] p-4 sm:p-5 text-white overflow-hidden">
            <div className="relative h-20 w-20 sm:h-40 sm:w-40 shrink-0 rounded-2xl overflow-hidden border-2 border-white/25 shadow-xl bg-slate-900">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={teacher.imageUrl}
                alt={teacher.name}
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div className="sm:text-center min-w-0">
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-slate-950">
                <ShieldCheck className="h-3 w-3" />
                RCSAVE Partner
              </span>
              <p className="mt-1.5 text-sm sm:text-base font-black leading-tight">
                {teacher.name}
              </p>
              <p className="text-[11px] text-white/80 font-medium">
                {teacher.meta}
              </p>
              <p className="hidden sm:block mt-2 text-[10px] text-emerald-200 font-semibold leading-snug">
                ৫০%+৫০% সহজ কিস্তি ও সরাসরি ভর্তি সাপোর্ট!
              </p>
            </div>
          </div>

          {/* Right Interactive Offer & Class Selector Panel */}
          <div className="p-4 sm:p-5 space-y-3.5">
            <div className="pr-7">
              <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-emerald-600 [html[data-theme='dark']_&]:text-emerald-400">
                <Sparkles className="h-3 w-3" />
                বিশেষ ডিসকাউন্ট অফার
              </span>
              <h2 className="mt-0.5 text-base sm:text-lg font-black text-[var(--text-primary)] leading-snug">
                তোমার ক্লাস সিলেক্ট করে সর্বোচ্চ ছাড় দেখে নাও!
              </h2>
            </div>

            {/* Interactive Promo Code Copy Strip */}
            <button
              type="button"
              onClick={handleCopyCodeOnly}
              className="w-full flex items-center justify-between rounded-xl border border-dashed border-[#1d4ed8]/45 bg-[#1d4ed8]/[0.07] px-3 py-2 text-xs transition hover:bg-[#1d4ed8]/12 cursor-pointer"
            >
              <span className="font-bold text-[var(--text-secondary)]">
                অফিশিয়াল কোড:{" "}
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
            <div>
              <p className="text-[11px] font-extrabold text-[var(--text-muted)] mb-1.5">
                ক্লাস / ব্যাচ বাছাই করো:
              </p>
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
            </div>

            {/* Primary CTA: Route to OUR classwise page first! */}
            <div className="rc-beam-wrap-gold rounded-xl shadow-md">
              <button
                type="button"
                onClick={handleExploreClass}
                className="relative z-10 w-full inline-flex items-center justify-center gap-1.5 rounded-[calc(0.75rem-2px)] bg-gradient-to-r from-emerald-600 to-teal-600 px-3.5 py-2.5 text-xs sm:text-sm font-black text-white hover:from-emerald-700 hover:to-teal-700 transition cursor-pointer"
              >
                <span>{selectedBatch.label} কোর্স ও অফার দেখো</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* Secondary CTA: Instant WhatsApp @md.salman7 */}
            <button
              type="button"
              onClick={handleWhatsAppConnect}
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#25D366]/15 border border-[#25D366]/40 px-3.5 py-2 text-xs font-extrabold text-emerald-800 [html[data-theme='dark']_&]:text-emerald-300 hover:bg-[#25D366]/25 transition cursor-pointer"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span>কোনো সমস্যা হলে WhatsApp-এ মেসেজ দাও</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
