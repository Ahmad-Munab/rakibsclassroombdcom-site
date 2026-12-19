"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, ArrowRight, ShieldAlert } from "lucide-react";

interface LoginFormProps {
  usingDefaultPassword: boolean;
}

export function AdminLoginForm({ usingDefaultPassword }: LoginFormProps) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Login failed");
        return;
      }
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-md rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7 shadow-2xl">
      <div className="mb-6 flex flex-col items-center text-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0097fe]/15 text-[#0097fe] border border-[#0097fe]/30">
          <Lock className="h-6 w-6" />
        </div>
        <h1 className="text-xl font-extrabold text-[var(--text-primary)]">
          Admin Panel লগইন
        </h1>
        <p className="mt-1 text-xs text-[var(--text-muted)]">
          কোর্স, ডিসকাউন্ট, ক্যাটাগরি এবং WhatsApp সেটিংস ম্যানেজ করুন
        </p>
      </div>

      {usingDefaultPassword && (
        <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-[#fbbf24]/30 bg-[#fbbf24]/10 p-3 text-xs text-[#fbbf24]">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
          <div>
            <strong>Dev Mode:</strong> <code>ADMIN_PASSWORD</code> সেট করা নেই।
            ডিফল্ট পাসওয়ার্ড: <code>admin123</code> (প্রোডাকশনে <code>.env</code>-এ
            পরিবর্তন করুন)।
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="admin-password"
            className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]"
          >
            Admin Password
          </label>
          <input
            id="admin-password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="পাসওয়ার্ড লিখুন..."
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[#0097fe] focus:outline-none"
          />
        </div>

        {error && (
          <p className="rounded-xl bg-red-500/10 px-3 py-2 text-xs font-semibold text-red-400">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0097fe] to-[#0944df] px-4 py-2.5 text-sm font-bold text-white transition hover:brightness-110 disabled:opacity-60 cursor-pointer"
        >
          <span>{loading ? "যাচাই হচ্ছে..." : "লগইন করুন"}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
