"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Check,
  Copy,
  MessageCircle,
  Phone,
  Send,
  Smartphone,
  Sparkles,
  Trash2,
} from "lucide-react";
import type { Course } from "@/db/schema";
import {
  AFFILIATE_CODE,
  buildDirectCheckoutLink,
  getStackedPriceBreakdown,
} from "@/lib/affiliate-config";
import { formatBDT } from "@/lib/utils";

interface LeadFollowupToolProps {
  courses: Course[];
}

type GreetingMode = "universal" | "salam" | "nomoshkar";
type TemplateMode = "followup" | "kisti" | "deadline";

interface FollowupLogItem {
  id: string;
  name: string;
  phone: string;
  courseTitle: string;
  channel: "WhatsApp" | "SMS";
  sentAt: string;
}

const LOG_STORAGE_KEY = "rc_admin_followup_log_v1";

const QUICK_PICKS = [
  { label: "Class 9 Science", slug: "acs-class-9-science-full" },
  { label: "Class 10 Science", slug: "acs-class-10-science-full" },
  { label: "Class 10 PCMMB", slug: "acs-class-10-pcmmb" },
  { label: "Class 8 Full", slug: "acs-class8" },
  { label: "SSC 27 Science", slug: "smc27" },
  { label: "HSC 28 EBI", slug: "hsc-28-ebi-full-hsc-combo-acs" },
  { label: "HSC 28 PCMB Full", slug: "hsc-28-pcmb-full" },
  { label: "HSC 28 PCMB+EBI", slug: "hsc-28-pcmb-ebi-full" },
];

const NON_MUSLIM_HINTS = [
  "paul",
  "das",
  "roy",
  "sen",
  "datta",
  "dutta",
  "saha",
  "mondal",
  "bose",
  "ghosh",
  "biswas",
  "barman",
  "debnath",
  "chakraborty",
  "sharma",
  "porimol",
  "promutto",
  "sanjoy",
  "abhi",
  "sujoy",
  "joy",
  "dip",
  "animesh",
  "pronoy",
  "shuvo",
  "subrata",
  "utpal",
  "bikash",
  "taposh",
  "partha",
];

function normalizePhoneForBD(raw: string): { wa: string; local: string } {
  const digits = raw.replace(/\D/g, "");
  if (!digits) return { wa: "", local: "" };
  if (digits.startsWith("8801") && digits.length >= 13) {
    return { wa: digits.slice(0, 13), local: `0${digits.slice(3, 13)}` };
  }
  if (digits.startsWith("01") && digits.length >= 11) {
    return { wa: `88${digits.slice(0, 11)}`, local: digits.slice(0, 11) };
  }
  if (digits.startsWith("1") && digits.length === 10) {
    return { wa: `880${digits}`, local: `0${digits}` };
  }
  return { wa: digits, local: digits };
}

export function LeadFollowupTool({ courses }: LeadFollowupToolProps) {
  const [studentName, setStudentName] = useState("");
  const [phoneInput, setPhoneInput] = useState("");
  const [greetingMode, setGreetingMode] = useState<GreetingMode>("universal");
  const [templateMode, setTemplateMode] = useState<TemplateMode>("followup");
  const [courseSearch, setCourseSearch] = useState("");
  const [selectedSlug, setSelectedSlug] = useState<string>(
    "acs-class-9-science-full"
  );
  const [copiedWa, setCopiedWa] = useState(false);
  const [copiedSms, setCopiedSms] = useState(false);
  const [logs, setLogs] = useState<FollowupLogItem[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LOG_STORAGE_KEY);
      if (saved) setLogs(JSON.parse(saved));
    } catch {
      // ignore
    }
  }, []);

  const saveLog = (channel: "WhatsApp" | "SMS") => {
    if (!phone.local) return;
    const entry: FollowupLogItem = {
      id: `${Date.now()}`,
      name: studentName.trim() || "Student",
      phone: phone.local,
      courseTitle: selectedCourse?.title || "Rakib's Classroom",
      channel,
      sentAt: new Date().toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
      }),
    };
    const next = [entry, ...logs].slice(0, 30);
    setLogs(next);
    try {
      localStorage.setItem(LOG_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const clearLogs = () => {
    setLogs([]);
    try {
      localStorage.removeItem(LOG_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  // Auto-switch away from Salam if a likely non-Muslim name is typed
  const handleNameChange = (val: string) => {
    setStudentName(val);
    const lower = val.toLowerCase();
    if (
      greetingMode === "salam" &&
      NON_MUSLIM_HINTS.some((hint) => lower.includes(hint))
    ) {
      setGreetingMode("universal");
    }
  };

  const filteredCourses = useMemo(() => {
    const q = courseSearch.trim().toLowerCase();
    if (!q) return courses;
    return courses.filter(
      (c) =>
        c.title.toLowerCase().includes(q) || c.slug.toLowerCase().includes(q)
    );
  }, [courses, courseSearch]);

  const selectedCourse = useMemo(
    () =>
      courses.find((c) => c.slug === selectedSlug) ?? courses[0] ?? undefined,
    [courses, selectedSlug]
  );

  const phone = normalizePhoneForBD(phoneInput);

  const { waMessage, smsMessage, directLink } = useMemo(() => {
    const firstName = studentName.trim().split(/\s+/)[0] || "";
    const nameSuffix = firstName ? ` ${firstName}` : "";

    const greeting =
      greetingMode === "salam"
        ? `আসসালামু আলাইকুম${nameSuffix}! 😊`
        : greetingMode === "nomoshkar"
          ? `নমস্কার${nameSuffix}! 😊`
          : `হাই${nameSuffix}! কেমন আছো? 😊`;

    const courseTitle =
      selectedCourse?.title || "Rakib's Classroom × ACS কোর্স";
    const pricingForLink = selectedCourse ? getStackedPriceBreakdown(selectedCourse) : null;
    const link = buildDirectCheckoutLink(selectedCourse?.affiliateLink, Boolean(pricingForLink && pricingForLink.earlyBirdDiscount > 0));
    const pricing = selectedCourse
      ? getStackedPriceBreakdown(selectedCourse)
      : null;

    const hay = `${selectedCourse?.slug || ""} ${courseTitle}`.toLowerCase();
    const isHsc = hay.includes("hsc") || hay.includes("pcmb");
    const isKisti =
      Boolean(selectedCourse) &&
      !isHsc &&
      (selectedCourse?.discountedPrice ?? 0) >= 6000;
    const isGift =
      isKisti &&
      (hay.includes("full") ||
        hay.includes("pcmmb") ||
        hay.includes("class-6") ||
        hay.includes("class6") ||
        hay.includes("class7") ||
        hay.includes("class8"));

    const kistiAmount = pricing
      ? formatBDT(Math.round(pricing.lowestEffectivePrice * 0.6))
      : "";
    const discountText =
      pricing && pricing.totalExtraSavings > 0
        ? formatBDT(pricing.totalExtraSavings)
        : "৳৩০০ পর্যন্ত";

    let wa = "";
    if (templateMode === "kisti" && isKisti) {
      wa = `${greeting}
দেখলাম তুমি Rakib's Classroom-এর "${courseTitle}" নিয়ে আগ্রহী ছিলে।

একটা দারুণ সুবিধা জানাতে নক দিলাম:
⏳ ১৪ জানুয়ারি আর্লি বার্ড অফার শেষ হয়ে যাবে!
💳 একসাথে পুরো টাকা না দিয়ে আজ মাত্র ${kistiAmount} (৬০% কিস্তি) দিয়েই ক্লাস শুরু করতে পারবে।
✅ আমাদের কোড ${AFFILIATE_CODE}-এ অতিরিক্ত ডিসকাউন্ট (${discountText} পর্যন্ত) পাবে।${
        isGift
          ? "\n🎁 সাথে ফ্রি পাচ্ছো Official Hoodie + Water Bottle (কুরিয়ারে)!"
          : ""
      }

🔗 সরাসরি ডিসকাউন্ট লিংক:
${link}

আমি কি তোমার নামে ৬০/৪০ কিস্তি লিংকটা বানিয়ে দেব?`;
    } else if (templateMode === "deadline") {
      wa = `${greeting}
একটা জরুরি রিমাইন্ডার—Rakib's Classroom-এর "${courseTitle}" কোর্সের ১৪ জানুয়ারির স্পেশাল অফারটা আর মাত্র কয়েকদিন বাকি!

✅ Chrome/Safari ব্রাউজারে নিচের লিংকে ঢুকলেই কোড ${AFFILIATE_CODE} অটো-অ্যাপ্লাই হয়ে ইনস্ট্যান্ট ডিসকাউন্ট পাবে।${
        isKisti ? `\n💳 ৬০% কিস্তিতে আজ মাত্র ${kistiAmount} দিয়েও শুরু করা যাবে!` : ""
      }${isGift ? "\n🎁 ফুল বান্ডেলে ফ্রি Hoodie + Water Bottle!" : ""}

🔗 ডাইরেক্ট লিংক:
${link}

ভর্তি হতে কোনো হেল্প লাগলে এখনই বলো!`;
    } else {
      wa = `${greeting}
দেখলাম তুমি Rakib's Classroom-এর "${courseTitle}" কোর্সটি দেখছিলে।

ভর্তি হতে বা পেমেন্টে কি কোনো সমস্যা হচ্ছে?
✅ Chrome/Safari ব্রাউজারে নিচের লিংকে ঢুকলেই অফিশিয়াল কোড ${AFFILIATE_CODE} অটো-অ্যাপ্লাই হয়ে ইনস্ট্যান্ট ছাড় পাবে! (লগইনের পর ২–৩ সেকেন্ডে অটো বসবে)${
        isKisti ? `\n💳 ৬০/৪০ কিস্তিতে আজ মাত্র ${kistiAmount} দিয়েই শুরু করা যাবে।` : ""
      }${isGift ? "\n🎁 সাথে ফ্রি Official Hoodie + Water Bottle (কুরিয়ারে)!" : ""}

🔗 ডাইরেক্ট ডিসকাউন্ট লিংক:
${link}

কোনো প্রশ্ন থাকলে নিঃসংকোচে বলো, আমি হেল্প করছি!`;
    }

    const sms = `Hi${nameSuffix}! Rakib's Classroom "${courseTitle}"-e 14 Jan porjonto special discount cholche (Code: ${AFFILIATE_CODE})${
      isKisti ? ` + 60/40 Kisti (${kistiAmount} today)` : ""
    }. Enroll in browser: ${link}`;

    return { waMessage: wa, smsMessage: sms, directLink: link };
  }, [studentName, greetingMode, templateMode, selectedCourse]);

  const waHref = phone.wa
    ? `https://wa.me/${phone.wa}?text=${encodeURIComponent(waMessage)}`
    : "";
  const smsHref = phone.local
    ? `sms:${phone.local}?body=${encodeURIComponent(smsMessage)}`
    : "";

  const handleCopy = async (text: string, type: "wa" | "sms") => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === "wa") {
        setCopiedWa(true);
        setTimeout(() => setCopiedWa(false), 2000);
      } else {
        setCopiedSms(true);
        setTimeout(() => setCopiedSms(false), 2000);
      }
    } catch {
      // ignore
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Left: Input Controls */}
      <div className="lg:col-span-5 space-y-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-black text-emerald-500">
            <Sparkles className="h-3.5 w-3.5" />
            100% Ban-Free · 1-Click Follow-Up
          </span>
          <h2 className="mt-1.5 text-lg font-extrabold text-[var(--text-primary)]">
            ড্যাশবোর্ড লিড ফলো-আপ জেনারেটর
          </h2>
          <p className="text-xs text-[var(--text-muted)]">
            নাম, নম্বর ও কোর্স সিলেক্ট করলেই WhatsApp + Normal SMS রেডি হয়ে যাবে!
          </p>
        </div>

        {/* Name & Phone */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-xs font-bold text-[var(--text-secondary)]">
              স্টুডেন্টের নাম
            </label>
            <input
              type="text"
              value={studentName}
              onChange={(e) => handleNameChange(e.target.value)}
              placeholder="যেমন: Taifur / Porimol"
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[#0097fe]"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-[var(--text-secondary)]">
              মোবাইল নম্বর (BD)
            </label>
            <input
              type="tel"
              value={phoneInput}
              onChange={(e) => setPhoneInput(e.target.value)}
              placeholder="017XXXXXXXX"
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)] font-mono outline-none focus:border-[#0097fe]"
            />
          </div>
        </div>

        {/* Greeting Selector (Default Universal to avoid awkwardness) */}
        <div>
          <label className="mb-1.5 block text-xs font-bold text-[var(--text-secondary)]">
            সম্ভাষণ (Greeting)
          </label>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { id: "universal", label: "হাই (সবার জন্য)" },
              { id: "salam", label: "সালাম" },
              { id: "nomoshkar", label: "নমস্কার" },
            ].map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setGreetingMode(g.id as GreetingMode)}
                className={`rounded-xl px-2.5 py-2 text-xs font-bold transition cursor-pointer ${
                  greetingMode === g.id
                    ? "bg-[#0097fe] text-white"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>

        {/* Template Selector */}
        <div>
          <label className="mb-1.5 block text-xs font-bold text-[var(--text-secondary)]">
            মেসেজের ধরন
          </label>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { id: "followup", label: "🔥 ফলো-আপ" },
              { id: "kisti", label: "💳 কিস্তি ক্লোজ" },
              { id: "deadline", label: "⏳ ১৪ জানুঃ" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTemplateMode(t.id as TemplateMode)}
                className={`rounded-xl px-2.5 py-2 text-xs font-bold transition cursor-pointer ${
                  templateMode === t.id
                    ? "bg-emerald-600 text-white"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Quick-Pick Hot Courses */}
        <div>
          <label className="mb-1.5 block text-xs font-bold text-[var(--text-secondary)]">
            হট কোর্স (১ ক্লিকে সিলেক্ট)
          </label>
          <div className="flex flex-wrap gap-1.5">
            {QUICK_PICKS.map((q) => (
              <button
                key={q.slug}
                type="button"
                onClick={() => setSelectedSlug(q.slug)}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
                  selectedSlug === q.slug
                    ? "bg-[#1d4ed8] text-white"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[#1d4ed8]"
                }`}
              >
                {q.label}
              </button>
            ))}
          </div>
        </div>

        {/* Full Course Search + Dropdown */}
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-[var(--text-secondary)]">
            যেকোনো কোর্স খুঁজুন ({courses.length}টি)
          </label>
          <input
            type="text"
            value={courseSearch}
            onChange={(e) => setCourseSearch(e.target.value)}
            placeholder="সার্চ করুন (যেমন: Physics, EBI, Class 9)..."
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs text-[var(--text-primary)] outline-none focus:border-[#0097fe]"
          />
          <select
            value={selectedSlug}
            onChange={(e) => setSelectedSlug(e.target.value)}
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] outline-none focus:border-[#0097fe]"
          >
            {filteredCourses.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.title} ({formatBDT(c.discountedPrice)})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Right: Ready-to-Send WhatsApp + Normal SMS + Today's Log */}
      <div className="lg:col-span-7 space-y-5">
        {/* WhatsApp Card */}
        <div className="rounded-2xl border border-emerald-500/30 bg-[var(--bg-card)] p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="inline-flex items-center gap-2 text-sm font-extrabold text-[var(--text-primary)]">
              <MessageCircle className="h-4 w-4 text-[#25D366]" />
              WhatsApp মেসেজ (অটো-লিংক: {AFFILIATE_CODE})
            </h3>
            <span className="text-[11px] font-mono text-[var(--text-muted)]">
              {phone.wa ? `+${phone.wa}` : "নম্বর দিন"}
            </span>
          </div>

          <pre className="whitespace-pre-wrap rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 text-xs leading-relaxed text-[var(--text-primary)] font-sans">
            {waMessage}
          </pre>

          <div className="flex flex-wrap gap-2">
            {waHref ? (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => saveLog("WhatsApp")}
                className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-xs font-black text-[#052e16] shadow-sm hover:opacity-95"
              >
                <Send className="h-3.5 w-3.5" />
                WhatsApp-এ ওপেন করে পাঠাও
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-bold text-[var(--text-muted)]">
                পাঠাতে বাম পাশে মোবাইল নম্বর দিন
              </span>
            )}

            <button
              type="button"
              onClick={() => handleCopy(waMessage, "wa")}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs font-bold text-[var(--text-primary)] hover:border-[#0097fe] cursor-pointer"
            >
              {copiedWa ? (
                <Check className="h-3.5 w-3.5 text-emerald-500" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              {copiedWa ? "কপিড!" : "মেসেজ কপি"}
            </button>
          </div>
        </div>

        {/* Normal SMS Card (For numbers WITHOUT WhatsApp!) */}
        <div className="rounded-2xl border border-sky-500/30 bg-[var(--bg-card)] p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="inline-flex items-center gap-2 text-sm font-extrabold text-[var(--text-primary)]">
              <Smartphone className="h-4 w-4 text-sky-500" />
              Normal SMS (যাদের WhatsApp নেই)
            </h3>
            <span className="text-[11px] font-mono text-[var(--text-muted)]">
              {directLink.replace("https://", "").slice(0, 32)}...
            </span>
          </div>

          <p className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-xs leading-relaxed text-[var(--text-primary)] font-mono">
            {smsMessage}
          </p>

          <div className="flex flex-wrap gap-2">
            {smsHref && (
              <a
                href={smsHref}
                onClick={() => saveLog("SMS")}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0097fe] px-4 py-2 text-xs font-black text-white hover:opacity-95"
              >
                <Phone className="h-3.5 w-3.5" />
                ফোনে SMS খুলো
              </a>
            )}
            <button
              type="button"
              onClick={() => handleCopy(smsMessage, "sms")}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-bold text-[var(--text-primary)] hover:border-[#0097fe] cursor-pointer"
            >
              {copiedSms ? (
                <Check className="h-3.5 w-3.5 text-emerald-500" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              {copiedSms ? "SMS কপিড!" : "SMS কপি"}
            </button>
          </div>
        </div>

        {/* Sent Log */}
        {logs.length > 0 && (
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-extrabold text-[var(--text-primary)]">
                আজকের ফলো-আপ লিস্ট ({logs.length} জন)
              </h4>
              <button
                type="button"
                onClick={clearLogs}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-red-400 hover:underline cursor-pointer"
              >
                <Trash2 className="h-3 w-3" />
                ক্লিয়ার
              </button>
            </div>
            <div className="max-h-40 overflow-y-auto divide-y divide-[var(--border-subtle)]">
              {logs.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-2 py-1.5 text-xs"
                >
                  <div className="min-w-0">
                    <span className="font-bold text-[var(--text-primary)]">
                      {item.name}
                    </span>{" "}
                    <span className="font-mono text-[var(--text-muted)]">
                      ({item.phone})
                    </span>
                    <p className="truncate text-[11px] text-[var(--text-muted)]">
                      {item.courseTitle}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <span className="rounded-md bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-bold text-emerald-500">
                      {item.channel}
                    </span>
                    <p className="text-[10px] text-[var(--text-muted)] mt-0.5">
                      {item.sentAt}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
