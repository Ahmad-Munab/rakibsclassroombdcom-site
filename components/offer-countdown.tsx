"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";

// 14 January 2027 23:59:59 Bangladesh Standard Time (UTC+06:00)
const DEADLINE_MS = new Date("2027-01-14T23:59:59+06:00").getTime();

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
}

function computeTimeLeft(): TimeLeft {
  const diff = DEADLINE_MS - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, expired: false };
}

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

interface OfferCountdownProps {
  variant?: "compact" | "badge" | "banner";
  className?: string;
}

export function OfferCountdown({
  variant = "badge",
  className = "",
}: OfferCountdownProps) {
  const [left, setLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setLeft(computeTimeLeft());
    const id = setInterval(() => {
      setLeft(computeTimeLeft());
    }, 1000);
    return () => clearInterval(id);
  }, []);

  if (left?.expired) return null;

  const timeText = left
    ? `${left.days}দিন ${pad2(left.hours)}:${pad2(left.minutes)}:${pad2(left.seconds)}`
    : "১৪ জানুঃ শেষ";

  if (variant === "compact") {
    return (
      <span
        className={`inline-flex items-center gap-1 rounded-md bg-red-600/12 border border-red-500/30 px-1.5 py-0.5 text-[10px] font-black text-red-600 [html[data-theme='dark']_&]:text-red-400 tabular-nums whitespace-nowrap ${className}`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-red-600 animate-pulse shrink-0" />
        <span>{timeText}</span>
      </span>
    );
  }

  if (variant === "banner") {
    return (
      <div
        className={`inline-flex items-center gap-2 rounded-xl bg-red-600/15 border border-red-500/40 px-3 py-1.5 text-xs font-black text-red-400 tabular-nums ${className}`}
      >
        <Clock className="h-3.5 w-3.5 text-red-500 animate-pulse shrink-0" />
        <span>১৪ জানুঃ অফার শেষ হতে বাকি: {timeText}</span>
      </div>
    );
  }

  return (
    <div
      className={`flex items-center justify-between gap-2 rounded-xl bg-red-600/10 border border-red-500/30 px-3 py-1.5 text-[11px] font-black text-red-600 [html[data-theme='dark']_&]:text-red-400 tabular-nums ${className}`}
    >
      <span className="inline-flex items-center gap-1.5">
        <span className="h-2 w-2 rounded-full bg-red-600 animate-pulse shrink-0" />
        ১৪ জানুয়ারি অফার শেষ!
      </span>
      <span className="font-mono tracking-tight">{timeText}</span>
    </div>
  );
}

export function OfferTopBar() {
  const [left, setLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setLeft(computeTimeLeft());
    const id = setInterval(() => {
      setLeft(computeTimeLeft());
    }, 1000);
    return () => clearInterval(id);
  }, []);

  if (left?.expired) return null;

  const timeText = left
    ? `${left.days}দিন ${pad2(left.hours)}:${pad2(left.minutes)}:${pad2(left.seconds)}`
    : "১৪ জানুঃ শেষ";

  return (
    <div className="pointer-events-auto w-full bg-gradient-to-r from-red-600 via-rose-600 to-red-600 text-white px-3 py-1 text-center text-[11px] sm:text-xs font-extrabold shadow-sm">
      <div className="mx-auto max-w-6xl flex items-center justify-center gap-2 flex-wrap">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-300 animate-pulse shrink-0" />
          <span>১৪ জানুঃ পর্যন্ত ৳১,০০০ আর্লি বার্ড + কোড RCSAVE + ৬০% কিস্তি!</span>
        </span>
        <span className="rounded bg-black/25 px-1.5 py-0.5 font-mono text-[10px] sm:text-[11px] tabular-nums">
          ⏳ {timeText}
        </span>
        <a
          href="https://rakibsclassroom.com/?ref=RCSAVE"
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-amber-300 underline-offset-2 text-amber-200 hover:text-white"
        >
          ভর্তি হোন →
        </a>
      </div>
    </div>
  );
}
