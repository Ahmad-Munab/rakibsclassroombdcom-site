"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  BookOpen,
  Check,
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  FolderKanban,
  LogOut,
  MessageCircle,
  Plus,
  Save,
  Settings,
  Trash2,
} from "lucide-react";
import { LeadFollowupTool } from "@/components/admin/lead-followup-tool";
import { calculateDiscountedPrice, formatBDT } from "@/lib/utils";
import type { Category, Course, SiteSettings } from "@/db/schema";
import type { CategoryWithCourses } from "@/lib/data";

interface AdminDashboardProps {
  categories: CategoryWithCourses[];
  courses: Course[];
  settings: SiteSettings;
  dbConnected: boolean;
}

type TabKey = "followup" | "courses" | "categories" | "settings";

export function AdminDashboard({
  categories,
  courses,
  settings: initialSettings,
  dbConnected,
}: AdminDashboardProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabKey>("followup");
  const [statusMsg, setStatusMsg] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  // Course form state
  const [editingCourseId, setEditingCourseId] = useState<number | null>(null);
  const [courseForm, setCourseForm] = useState({
    categoryId: categories[0]?.id ?? 1,
    title: "",
    instructorName: "",
    badge: "",
    originalPrice: "0",
    discountPercent: String(initialSettings.defaultDiscountPercent ?? 5),
    discountedPrice: "0",
    affiliateLink: "",
    thumbnailUrl: "",
    shortDescription: "",
    highlights: "",
    whatsappMessage: "",
    isFeatured: false,
    isPublished: true,
    sortOrder: "0",
  });
  const [savingCourse, setSavingCourse] = useState(false);

  // Category form state
  const [catForm, setCatForm] = useState({
    sectionNumber: String(categories.length + 1).padStart(2, "0"),
    nameBn: "",
    nameEn: "",
    subtitle: "",
    badge: "",
    isFreeSection: false,
  });
  const [savingCat, setSavingCat] = useState(false);

  // Settings form state
  const [settingsForm, setSettingsForm] = useState({
    brandName: initialSettings.brandName,
    brandTagline: initialSettings.brandTagline,
    whatsappNumber: initialSettings.whatsappNumber,
    whatsappDisplay: initialSettings.whatsappDisplay,
    defaultDiscountPercent: String(initialSettings.defaultDiscountPercent),
    announcementText: initialSettings.announcementText,
    facebookUrl: initialSettings.facebookUrl,
    youtubeUrl: initialSettings.youtubeUrl,
    supportEmail: initialSettings.supportEmail,
  });
  const [savingSettings, setSavingSettings] = useState(false);

  const notify = (type: "ok" | "err", text: string) => {
    setStatusMsg({ type, text });
    setTimeout(() => setStatusMsg(null), 4500);
  };

  const resetCourseForm = () => {
    setEditingCourseId(null);
    setCourseForm({
      categoryId: categories[0]?.id ?? 1,
      title: "",
      instructorName: "",
      badge: "",
      originalPrice: "0",
      discountPercent: String(initialSettings.defaultDiscountPercent ?? 5),
      discountedPrice: "0",
      affiliateLink: "",
      thumbnailUrl: "",
      shortDescription: "",
      highlights: "",
      whatsappMessage: "",
      isFeatured: false,
      isPublished: true,
      sortOrder: "0",
    });
  };

  const handlePriceOrDiscountChange = (
    nextOriginal: string,
    nextPercent: string
  ) => {
    const orig = Math.max(0, Number(nextOriginal) || 0);
    const pct = Math.max(0, Math.min(95, Number(nextPercent) || 0));
    const disc = calculateDiscountedPrice(orig, pct);
    setCourseForm((prev) => ({
      ...prev,
      originalPrice: nextOriginal,
      discountPercent: nextPercent,
      discountedPrice: String(disc),
    }));
  };

  const startEditCourse = (course: Course) => {
    setEditingCourseId(course.id);
    setCourseForm({
      categoryId: course.categoryId,
      title: course.title,
      instructorName: course.instructorName,
      badge: course.badge,
      originalPrice: String(course.originalPrice),
      discountPercent: String(course.discountPercent),
      discountedPrice: String(course.discountedPrice),
      affiliateLink: course.affiliateLink,
      thumbnailUrl: course.thumbnailUrl,
      shortDescription: course.shortDescription,
      highlights: course.highlights,
      whatsappMessage: course.whatsappMessage,
      isFeatured: course.isFeatured,
      isPublished: course.isPublished,
      sortOrder: String(course.sortOrder),
    });
    setActiveTab("courses");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSaveCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingCourse(true);
    try {
      const payload = {
        ...(editingCourseId ? { id: editingCourseId } : {}),
        categoryId: Number(courseForm.categoryId),
        title: courseForm.title,
        instructorName: courseForm.instructorName,
        badge: courseForm.badge,
        originalPrice: Number(courseForm.originalPrice) || 0,
        discountPercent: Number(courseForm.discountPercent) || 0,
        discountedPrice: Number(courseForm.discountedPrice) || 0,
        affiliateLink: courseForm.affiliateLink,
        thumbnailUrl: courseForm.thumbnailUrl,
        shortDescription: courseForm.shortDescription,
        highlights: courseForm.highlights,
        whatsappMessage: courseForm.whatsappMessage,
        isFeatured: courseForm.isFeatured,
        isPublished: courseForm.isPublished,
        sortOrder: Number(courseForm.sortOrder) || 0,
      };

      const res = await fetch("/api/admin/courses", {
        method: editingCourseId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        notify("err", data.error || "কোর্স সেভ করা যায়নি");
        return;
      }

      notify(
        "ok",
        editingCourseId ? "কোর্স আপডেট হয়েছে!" : "নতুন কোর্স যুক্ত হয়েছে!"
      );
      resetCourseForm();
      router.refresh();
    } catch {
      notify("err", "নেটওয়ার্ক সমস্যা হয়েছে");
    } finally {
      setSavingCourse(false);
    }
  };

  const handleTogglePublish = async (course: Course) => {
    const res = await fetch("/api/admin/courses", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: course.id, isPublished: !course.isPublished }),
    });
    if (res.ok) {
      notify(
        "ok",
        course.isPublished ? "কোর্স ড্রাফট করা হয়েছে" : "কোর্স পাবলিশ করা হয়েছে"
      );
      router.refresh();
    }
  };

  const handleDeleteCourse = async (id: number) => {
    if (!confirm("আপনি কি নিশ্চিত এই কোর্সটি ডিলিট করতে চান?")) return;
    const res = await fetch(`/api/admin/courses?id=${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      notify("ok", "কোর্স ডিলিট হয়েছে");
      if (editingCourseId === id) resetCourseForm();
      router.refresh();
    }
  };

  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingCat(true);
    try {
      const res = await fetch("/api/admin/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...catForm,
          sortOrder: categories.length + 1,
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        notify("err", data.error || "ক্যাটাগরি তৈরি করা যায়নি");
        return;
      }
      notify("ok", "নতুন ক্যাটাগরি যুক্ত হয়েছে!");
      setCatForm({
        sectionNumber: String(categories.length + 2).padStart(2, "0"),
        nameBn: "",
        nameEn: "",
        subtitle: "",
        badge: "",
        isFreeSection: false,
      });
      router.refresh();
    } finally {
      setSavingCat(false);
    }
  };

  const handleToggleCategory = async (cat: Category) => {
    const res = await fetch("/api/admin/categories", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: cat.id, isActive: !cat.isActive }),
    });
    if (res.ok) {
      notify("ok", `${cat.nameBn} আপডেট হয়েছে`);
      router.refresh();
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...settingsForm,
          defaultDiscountPercent: Number(settingsForm.defaultDiscountPercent) || 0,
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        notify("err", data.error || "সেটিংস সেভ করা যায়নি");
        return;
      }
      notify("ok", "সাইট সেটিংস আপডেট হয়েছে!");
      router.refresh();
    } finally {
      setSavingSettings(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    router.refresh();
  };

  const categoryMap = new Map(categories.map((c) => [c.id, c]));

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-[var(--text-primary)]">
            Admin Panel — {initialSettings.brandName}
          </h1>
          <p className="text-xs text-[var(--text-muted)]">
            কোর্স, ডিসকাউন্ট, ক্যাটাগরি এবং WhatsApp নম্বর ম্যানেজ করুন
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-bold text-[var(--text-primary)] hover:border-[#0097fe]"
          >
            <ExternalLink className="h-3.5 w-3.5 text-[#0097fe]" />
            লাইভ সাইট দেখুন
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2 text-xs font-bold text-red-400 hover:bg-red-500/20 cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            লগআউট
          </button>
        </div>
      </div>

      {/* DB Not Connected Warning */}
      {!dbConnected && (
        <div className="flex items-start gap-3 rounded-2xl border border-[#fbbf24]/40 bg-[#fbbf24]/10 p-4 text-sm text-[#fbbf24]">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
          <div className="space-y-1">
            <p className="font-bold">
              Neon Postgres (DATABASE_URL) এখনো কানেক্ট করা হয়নি
            </p>
            <p className="text-xs opacity-90">
              কোর্স সেভ করতে <code>.env</code> ফাইলে <code>DATABASE_URL</code>{" "}
              যোগ করে টার্মিনালে <code>bun run db:push</code> রান করুন।
            </p>
          </div>
        </div>
      )}

      {/* Toast Message */}
      {statusMsg && (
        <div
          className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-bold ${
            statusMsg.type === "ok"
              ? "border border-[#25D366]/40 bg-[#25D366]/15 text-[#25D366]"
              : "border border-red-500/40 bg-red-500/15 text-red-400"
          }`}
        >
          <Check className="h-4 w-4" />
          <span>{statusMsg.text}</span>
        </div>
      )}

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveTab("followup")}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition cursor-pointer ${
            activeTab === "followup"
              ? "bg-emerald-600 text-white"
              : "border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)]"
          }`}
        >
          <MessageCircle className="h-4 w-4" />
          ⚡ Lead Follow-Up (WhatsApp + SMS)
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("courses")}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition cursor-pointer ${
            activeTab === "courses"
              ? "bg-[#0097fe] text-white"
              : "border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)]"
          }`}
        >
          <BookOpen className="h-4 w-4" />
          কোর্সসমূহ ({courses.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("categories")}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition cursor-pointer ${
            activeTab === "categories"
              ? "bg-[#0097fe] text-white"
              : "border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)]"
          }`}
        >
          <FolderKanban className="h-4 w-4" />
          সেকশন ও ক্যাটাগরি ({categories.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("settings")}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition cursor-pointer ${
            activeTab === "settings"
              ? "bg-[#0097fe] text-white"
              : "border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)]"
          }`}
        >
          <Settings className="h-4 w-4" />
          WhatsApp ও সাইট সেটিংস
        </button>
      </div>

      {/* TAB 0: LEAD FOLLOW-UP (WHATSAPP + SMS) */}
      {activeTab === "followup" && <LeadFollowupTool courses={courses} />}

      {/* TAB 1: COURSES */}
      {activeTab === "courses" && (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Course Form */}
          <form
            onSubmit={handleSaveCourse}
            className="lg:col-span-5 space-y-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 h-fit"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
                {editingCourseId ? "কোর্স এডিট করুন" : "নতুন কোর্স যোগ করুন"}
              </h2>
              {editingCourseId && (
                <button
                  type="button"
                  onClick={resetCourseForm}
                  className="text-xs font-semibold text-[#0097fe] hover:underline cursor-pointer"
                >
                  বাতিল করুন
                </button>
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
                সেকশন / ক্যাটাগরি *
              </label>
              <select
                value={courseForm.categoryId}
                onChange={(e) =>
                  setCourseForm((prev) => ({
                    ...prev,
                    categoryId: Number(e.target.value),
                  }))
                }
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)] focus:border-[#0097fe] focus:outline-none"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.sectionNumber} — {cat.nameBn}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
                কোর্সের নাম (Title) *
              </label>
              <input
                type="text"
                required
                value={courseForm.title}
                onChange={(e) =>
                  setCourseForm((prev) => ({ ...prev, title: e.target.value }))
                }
                placeholder="যেমন: SSC 27 Master Course (Science)"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)] focus:border-[#0097fe] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
                  ইন্সট্রাক্টর (ঐচ্ছিক)
                </label>
                <input
                  type="text"
                  value={courseForm.instructorName}
                  onChange={(e) =>
                    setCourseForm((prev) => ({
                      ...prev,
                      instructorName: e.target.value,
                    }))
                  }
                  placeholder="যেমন: Rakibul Islam"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)] focus:border-[#0097fe] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
                  ব্যাজ (ঐচ্ছিক)
                </label>
                <input
                  type="text"
                  value={courseForm.badge}
                  onChange={(e) =>
                    setCourseForm((prev) => ({ ...prev, badge: e.target.value }))
                  }
                  placeholder="যেমন: Best Seller"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)] focus:border-[#0097fe] focus:outline-none"
                />
              </div>
            </div>

            {/* Pricing & Discount */}
            <div className="grid grid-cols-3 gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-[var(--text-muted)]">
                  অরিজিনাল ফি (৳)
                </label>
                <input
                  type="number"
                  min={0}
                  value={courseForm.originalPrice}
                  onChange={(e) =>
                    handlePriceOrDiscountChange(
                      e.target.value,
                      courseForm.discountPercent
                    )
                  }
                  className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1.5 text-sm text-[var(--text-primary)] focus:border-[#0097fe] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-[var(--text-muted)]">
                  ডিসকাউন্ট (%)
                </label>
                <input
                  type="number"
                  min={0}
                  max={95}
                  value={courseForm.discountPercent}
                  onChange={(e) =>
                    handlePriceOrDiscountChange(
                      courseForm.originalPrice,
                      e.target.value
                    )
                  }
                  className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1.5 text-sm text-[#fbbf24] font-bold focus:border-[#0097fe] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-[var(--text-muted)]">
                  অফার মূল্য (৳)
                </label>
                <input
                  type="number"
                  min={0}
                  value={courseForm.discountedPrice}
                  onChange={(e) =>
                    setCourseForm((prev) => ({
                      ...prev,
                      discountedPrice: e.target.value,
                    }))
                  }
                  className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1.5 text-sm font-bold text-[#25D366] focus:border-[#0097fe] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
                অ্যাফিলিয়েট Buy লিংক (URL)
              </label>
              <input
                type="url"
                value={courseForm.affiliateLink}
                onChange={(e) =>
                  setCourseForm((prev) => ({
                    ...prev,
                    affiliateLink: e.target.value,
                  }))
                }
                placeholder="https://rakibsclassroom.com/..."
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)] focus:border-[#0097fe] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
                থাম্বনেইল ইমেজ লিংক (URL)
              </label>
              <input
                type="url"
                value={courseForm.thumbnailUrl}
                onChange={(e) =>
                  setCourseForm((prev) => ({
                    ...prev,
                    thumbnailUrl: e.target.value,
                  }))
                }
                placeholder="https://.../thumbnail.jpg"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)] focus:border-[#0097fe] focus:outline-none"
              />
              {courseForm.thumbnailUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={courseForm.thumbnailUrl}
                  alt="Preview"
                  className="mt-2 aspect-video w-full rounded-xl object-cover border border-[var(--border-subtle)]"
                />
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
                সংক্ষিপ্ত বিবরণ (Description)
              </label>
              <textarea
                rows={2}
                value={courseForm.shortDescription}
                onChange={(e) =>
                  setCourseForm((prev) => ({
                    ...prev,
                    shortDescription: e.target.value,
                  }))
                }
                placeholder="কোর্সটি সম্পর্কে ২-৩ লাইনের বিবরণ..."
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)] focus:border-[#0097fe] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
                কোর্সের সুবিধাসমূহ (প্রতি লাইনে ১টি পয়েন্ট)
              </label>
              <textarea
                rows={3}
                value={courseForm.highlights}
                onChange={(e) =>
                  setCourseForm((prev) => ({
                    ...prev,
                    highlights: e.target.value,
                  }))
                }
                placeholder={"লাইভ ও রেকর্ডেড ক্লাস\nলেকচার শিট PDF\nসাপ্তাহিক মডেল টেস্ট"}
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)] focus:border-[#0097fe] focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-4 pt-1">
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--text-secondary)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={courseForm.isPublished}
                  onChange={(e) =>
                    setCourseForm((prev) => ({
                      ...prev,
                      isPublished: e.target.checked,
                    }))
                  }
                  className="h-4 w-4 accent-[#0097fe]"
                />
                সাইটে পাবলিশ রাখুন
              </label>
            </div>

            <button
              type="submit"
              disabled={savingCourse || !dbConnected}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0097fe] to-[#0944df] px-4 py-2.5 text-sm font-bold text-white transition hover:brightness-110 disabled:opacity-50 cursor-pointer"
            >
              <Save className="h-4 w-4" />
              <span>
                {savingCourse
                  ? "সেভ হচ্ছে..."
                  : editingCourseId
                    ? "কোর্স আপডেট করুন"
                    : "কোর্স যুক্ত করুন"}
              </span>
            </button>
          </form>

          {/* Courses List */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
                আপলোড করা কোর্সসমূহ ({courses.length})
              </h2>
            </div>

            {courses.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-card)] p-10 text-center space-y-2">
                <BookOpen className="mx-auto h-10 w-10 text-[#0097fe]/60" />
                <p className="text-base font-bold text-[var(--text-primary)]">
                  এখনো কোনো কোর্স আপলোড করা হয়নি
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  বাম পাশের ফর্ম ব্যবহার করে আপনার প্রথম কোর্সটি যুক্ত করুন।
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {courses.map((course) => {
                  const cat = categoryMap.get(course.categoryId);
                  return (
                    <div
                      key={course.id}
                      className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 sm:flex-row sm:items-center"
                    >
                      <div className="flex items-start gap-3">
                        <div className="h-16 w-24 shrink-0 overflow-hidden rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                          {course.thumbnailUrl ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={course.thumbnailUrl}
                              alt={course.title}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center text-[10px] text-[var(--text-muted)]">
                              No Image
                            </div>
                          )}
                        </div>
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-md bg-[#0097fe]/15 px-2 py-0.5 text-[11px] font-bold text-[#0097fe]">
                              {cat?.nameBn ?? "Uncategorized"}
                            </span>
                            {!course.isPublished && (
                              <span className="rounded-md bg-amber-500/15 px-2 py-0.5 text-[11px] font-bold text-amber-400">
                                Hidden
                              </span>
                            )}
                          </div>
                          <h3 className="text-sm font-bold text-[var(--text-primary)]">
                            {course.title}
                          </h3>
                          <div className="flex items-center gap-2 text-xs">
                            <span className="font-bold text-[#25D366]">
                              {formatBDT(course.discountedPrice)}
                            </span>
                            {course.originalPrice > course.discountedPrice && (
                              <>
                                <span className="text-[var(--text-muted)] line-through">
                                  {formatBDT(course.originalPrice)}
                                </span>
                                <span className="text-[#fbbf24]">
                                  ({course.discountPercent}% ছাড়)
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 self-end sm:self-center">
                        <button
                          type="button"
                          onClick={() => handleTogglePublish(course)}
                          title={course.isPublished ? "Hide" : "Publish"}
                          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 text-[var(--text-secondary)] hover:text-[#0097fe] cursor-pointer"
                        >
                          {course.isPublished ? (
                            <Eye className="h-4 w-4" />
                          ) : (
                            <EyeOff className="h-4 w-4" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => startEditCourse(course)}
                          title="Edit"
                          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 text-[var(--text-secondary)] hover:text-[#fbbf24] cursor-pointer"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteCourse(course.id)}
                          title="Delete"
                          className="rounded-lg border border-red-500/20 bg-red-500/10 p-2 text-red-400 hover:bg-red-500/20 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: CATEGORIES */}
      {activeTab === "categories" && (
        <div className="grid gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleCreateCategory}
            className="lg:col-span-5 space-y-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 h-fit"
          >
            <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
              নতুন সেকশন / ক্যাটাগরি যোগ করুন
            </h2>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
                  নম্বর
                </label>
                <input
                  type="text"
                  value={catForm.sectionNumber}
                  onChange={(e) =>
                    setCatForm((p) => ({ ...p, sectionNumber: e.target.value }))
                  }
                  placeholder="07"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)]"
                />
              </div>
              <div className="col-span-2">
                <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
                  বাংলা নাম *
                </label>
                <input
                  type="text"
                  required
                  value={catForm.nameBn}
                  onChange={(e) =>
                    setCatForm((p) => ({ ...p, nameBn: e.target.value }))
                  }
                  placeholder="যেমন: এডমিশন প্রোগ্রাম"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
                  ইংরেজি নাম
                </label>
                <input
                  type="text"
                  value={catForm.nameEn}
                  onChange={(e) =>
                    setCatForm((p) => ({ ...p, nameEn: e.target.value }))
                  }
                  placeholder="Admission"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
                  ব্যাজ
                </label>
                <input
                  type="text"
                  value={catForm.badge}
                  onChange={(e) =>
                    setCatForm((p) => ({ ...p, badge: e.target.value }))
                  }
                  placeholder="Varsity / Medical"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)]"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
                সাবটাইটেল
              </label>
              <input
                type="text"
                value={catForm.subtitle}
                onChange={(e) =>
                  setCatForm((p) => ({ ...p, subtitle: e.target.value }))
                }
                placeholder="সম্পূর্ণ প্রস্তুতি"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)]"
              />
            </div>

            <button
              type="submit"
              disabled={savingCat || !dbConnected}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0097fe] px-4 py-2.5 text-sm font-bold text-white disabled:opacity-50 cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span>{savingCat ? "যুক্ত হচ্ছে..." : "ক্যাটাগরি যোগ করুন"}</span>
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
              ওয়েবসাইটের সব সেকশন ও ক্যাটাগরি
            </h2>
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="flex items-center justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#0097fe]/15 text-sm font-extrabold text-[#0097fe]">
                    {cat.sectionNumber}
                  </span>
                  <div>
                    <div className="font-bold text-[var(--text-primary)]">
                      {cat.nameBn}{" "}
                      <span className="text-xs font-normal text-[var(--text-muted)]">
                        ({cat.courses.length} courses)
                      </span>
                    </div>
                    <div className="text-xs text-[var(--text-muted)]">
                      {cat.subtitle || cat.nameEn}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={!dbConnected}
                  onClick={() => handleToggleCategory(cat)}
                  className={`rounded-full px-3 py-1 text-xs font-bold cursor-pointer ${
                    cat.isActive
                      ? "bg-[#25D366]/15 text-[#25D366]"
                      : "bg-zinc-500/20 text-zinc-400"
                  }`}
                >
                  {cat.isActive ? "Active" : "Hidden"}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: SETTINGS */}
      {activeTab === "settings" && (
        <form
          onSubmit={handleSaveSettings}
          className="max-w-2xl space-y-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6"
        >
          <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
            WhatsApp এবং ব্র্যান্ড সেটিংস
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
                WhatsApp নম্বর (কান্ট্রি কোডসহ, শুধু সংখ্যা)
              </label>
              <input
                type="text"
                required
                value={settingsForm.whatsappNumber}
                onChange={(e) =>
                  setSettingsForm((p) => ({
                    ...p,
                    whatsappNumber: e.target.value,
                  }))
                }
                placeholder="8801581981332"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
                ডিসপ্লে WhatsApp নম্বর
              </label>
              <input
                type="text"
                value={settingsForm.whatsappDisplay}
                onChange={(e) =>
                  setSettingsForm((p) => ({
                    ...p,
                    whatsappDisplay: e.target.value,
                  }))
                }
                placeholder="+880 1581-981332"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)]"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
                ব্র্যান্ডের নাম
              </label>
              <input
                type="text"
                required
                value={settingsForm.brandName}
                onChange={(e) =>
                  setSettingsForm((p) => ({ ...p, brandName: e.target.value }))
                }
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
                ডিফল্ট ডিসকাউন্ট (%)
              </label>
              <input
                type="number"
                min={0}
                max={95}
                value={settingsForm.defaultDiscountPercent}
                onChange={(e) =>
                  setSettingsForm((p) => ({
                    ...p,
                    defaultDiscountPercent: e.target.value,
                  }))
                }
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)]"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
              টপ অ্যানাউন্সমেন্ট ব্যানার টেক্সট
            </label>
            <input
              type="text"
              value={settingsForm.announcementText}
              onChange={(e) =>
                setSettingsForm((p) => ({
                  ...p,
                  announcementText: e.target.value,
                }))
              }
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)]"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[var(--text-secondary)]">
              ব্র্যান্ড ট্যাগলাইন
            </label>
            <textarea
              rows={2}
              value={settingsForm.brandTagline}
              onChange={(e) =>
                setSettingsForm((p) => ({ ...p, brandTagline: e.target.value }))
              }
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)]"
            />
          </div>

          <button
            type="submit"
            disabled={savingSettings || !dbConnected}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0097fe] to-[#0944df] px-6 py-2.5 text-sm font-bold text-white disabled:opacity-50 cursor-pointer"
          >
            <Save className="h-4 w-4" />
            <span>{savingSettings ? "সেভ হচ্ছে..." : "সেটিংস সেভ করুন"}</span>
          </button>
        </form>
      )}
    </div>
  );
}
