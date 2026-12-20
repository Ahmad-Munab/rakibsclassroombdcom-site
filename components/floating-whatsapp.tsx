"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen, Check, Copy, MessageCircle, X } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/utils";

interface FloatingWhatsappProps {
  whatsappNumber: string;
}

export function FloatingWhatsapp({ whatsappNumber }: FloatingWhatsappProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const href = buildWhatsAppUrl(
    whatsappNumber,
    "হ্যালো! আমি Rakib's Classroom-এর কোর্স কিনতে চাই এবং ডিসকাউন্ট/ভর্তি গাইডলাইন সম্পর্কে জানতে চাই।"
  );

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText("RCSAVE");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="fixed bottom-16 md:bottom-5 right-4 md:right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="rc-helpline-card w-72 sm:w-80 rounded-2xl border overflow-hidden">
          <div
            className="px-4 py-3 text-white flex items-center justify-between"
            style={{ background: "linear-gradient(135deg, #25d366, #128c7e)" }}
          >
            <div>
              <p className="text-[11px] font-semibold text-white/90">
                Rakib&apos;s Classroom Partner
              </p>
              <p className="text-sm font-bold">সরাসরি হেল্পলাইন</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close helpline"
              className="rounded-full p-1 text-white/85 hover:bg-white/15 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="divide-y divide-[var(--hl-border)]">
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-4 py-3 hover:bg-[var(--hl-hover)] transition-colors"
            >
              <span className="h-10 w-10 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0">
                <MessageCircle className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <span className="block text-[11px] font-semibold text-[var(--hl-muted)]">
                  WhatsApp Chat
                </span>
                <span className="block text-sm font-bold text-[var(--hl-text)]">
                  ভর্তি ও কোর্স গাইডলাইন
                </span>
              </div>
              <span className="rounded-full bg-[#25D366]/15 px-2.5 py-1 text-[11px] font-bold text-[#128c7e]">
                Chat
              </span>
            </a>

            <button
              type="button"
              onClick={copyCode}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[var(--hl-hover)] transition-colors text-left cursor-pointer"
            >
              <span className="h-10 w-10 rounded-full bg-[#0944df] text-white flex items-center justify-center shrink-0">
                {copied ? (
                  <Check className="h-5 w-5" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </span>
              <div className="min-w-0 flex-1">
                <span className="block text-[11px] font-semibold text-[var(--hl-muted)]">
                  Partner Code
                </span>
                <span className="block text-sm font-bold font-mono text-[var(--hl-text)]">
                  {copied ? "Copied RCSAVE!" : "RCSAVE"}
                </span>
              </div>
              <span className="rounded-full bg-[#0944df]/10 px-2.5 py-1 text-[11px] font-bold text-[#0944df]">
                {copied ? "Copied" : "Copy"}
              </span>
            </button>

            <Link
              href="/courses"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-4 py-3 hover:bg-[var(--hl-hover)] transition-colors"
            >
              <span className="h-10 w-10 rounded-full bg-[#ea580c] text-white flex items-center justify-center shrink-0">
                <BookOpen className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <span className="block text-[11px] font-semibold text-[var(--hl-muted)]">
                  Browse Catalog
                </span>
                <span className="block text-sm font-bold text-[var(--hl-text)]">
                  সকল কোর্স ও বান্ডেল দেখো
                </span>
              </div>
            </Link>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="WhatsApp Helpline"
        className="relative rc-hl-pill inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold text-white transition hover:scale-105 cursor-pointer"
      >
        <span
          className="rc-hl-ring absolute inset-0 rounded-full pointer-events-none"
          aria-hidden="true"
        />
        <MessageCircle className="h-5 w-5 relative z-10" />
        <span className="relative z-10">হেল্পলাইন</span>
      </button>
    </div>
  );
}
